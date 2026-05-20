import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, MicOff, Volume2, VolumeX, Send, X, MessageCircle, Minimize2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function VoiceAssistant({ userProfile, financialPlan }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [conversation, setConversation] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-IN';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCurrentInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Initialize speech synthesis
    synthRef.current = window.speechSynthesis;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation]);

  // Add welcome message on first open
  useEffect(() => {
    if (isOpen && conversation.length === 0) {
      const greetings = ['Namaste', 'Hello', 'Welcome'];
      const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
      
      const welcomeMessage = {
        role: 'assistant',
        content: `${randomGreeting} ${userProfile?.name || 'there'}! I'm your FIN-WISE AI financial advisor. I'm here to help you understand your financial plan, explain investment options, and guide you through your wealth-building journey. What would you like to know today?`
      };
      setConversation([welcomeMessage]);
      speak(welcomeMessage.content);
    }
  }, [isOpen]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speak = (text) => {
    if (synthRef.current && text) {
      // Cancel any ongoing speech
      synthRef.current.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Make voice more humanized
      utterance.lang = 'en-IN';
      utterance.rate = 0.95; // Slightly slower for better clarity
      utterance.pitch = 1.1; // Slightly higher pitch for friendliness
      utterance.volume = 0.9;
      
      // Try to select a female voice for more natural feel (if available)
      const voices = synthRef.current.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && voice.name.toLowerCase().includes('female')
      ) || voices.find(voice => voice.lang.includes('en-IN')) || voices[0];
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      synthRef.current.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const handleClose = () => {
    stopSpeaking();
    stopListening();
    setIsOpen(false);
    setConversation([]);
    setCurrentInput('');
  };

  const handleMinimize = () => {
    stopSpeaking();
    setIsOpen(false);
  };

  const handleSendMessage = async () => {
    if (!currentInput.trim() || isProcessing) return;

    const userMessage = {
      role: 'user',
      content: currentInput
    };

    setConversation(prev => [...prev, userMessage]);
    setCurrentInput('');
    setIsProcessing(true);

    try {
      // Build context about user's financial situation
      const contextPrompt = buildContextPrompt(userProfile, financialPlan, currentInput);

      // Call LLM
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: contextPrompt,
        add_context_from_internet: false
      });

      const assistantMessage = {
        role: 'assistant',
        content: response
      };

      setConversation(prev => [...prev, assistantMessage]);
      speak(response);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage = {
        role: 'assistant',
        content: "I apologize for the inconvenience. I'm having trouble processing your request right now. Could you please try rephrasing your question?"
      };
      setConversation(prev => [...prev, errorMessage]);
      speak(errorMessage.content);
    } finally {
      setIsProcessing(false);
    }
  };

  const buildContextPrompt = (profile, plan, question) => {
    let context = `You are FIN-WISE, a warm, friendly, and highly knowledgeable financial advisor assistant specifically for Indian users. You speak in a conversational, empathetic manner while providing expert financial guidance.

USER'S FINANCIAL PROFILE:
`;

    if (profile) {
      context += `- Name: ${profile.name}
- Age: ${profile.age} years old
- Monthly Income: ₹${(profile.income_monthly / 1000).toFixed(0)}K
- Monthly Expenses: ₹${(profile.expenses_monthly / 1000).toFixed(0)}K
- Monthly Surplus: ₹${((profile.income_monthly - profile.expenses_monthly) / 1000).toFixed(0)}K
- Dependents: ${profile.dependents || 0}
- Risk Tolerance: ${profile.risk_tolerance}/5
- Investment Preference: ${profile.investment_preference}
`;
    }

    if (plan) {
      context += `
FINANCIAL PLAN SUMMARY:
- Financial Health Score: ${plan.financial_health_score}/100
- Emergency Fund Status: ${plan.emergency_fund_status ? 'Funded ✓' : 'Needs Attention'}
- Total Wealth: ₹${((plan.summary?.total_wealth || 0) / 100000).toFixed(1)} Lakhs
- Recommended Allocation: ${plan.portfolio_allocation?.equity}% Equity, ${plan.portfolio_allocation?.debt}% Debt, ${plan.portfolio_allocation?.gold}% Gold

TOP PRIORITY ACTIONS:
${plan.action_plan?.slice(0, 3).map((action, i) => `${i + 1}. ${action.title}`).join('\n') || 'No actions yet'}
`;
    }

    context += `
INSTRUCTIONS FOR YOUR RESPONSE:
1. Be warm, conversational, and encouraging - like a trusted friend who happens to be a financial expert
2. Use simple, everyday language - avoid complex jargon unless necessary (then explain it clearly)
3. Be specific with numbers using Indian format (Lakhs/Crores)
4. Always acknowledge emotions around money - it's okay to be worried or confused
5. Provide actionable advice with clear next steps
6. Always include risk disclaimers when discussing investments, but in a natural way
7. Keep responses concise but comprehensive (3-5 sentences for simple questions, more for complex ones)
8. Use examples and analogies when explaining complex concepts
9. Encourage the user positively - celebrate their financial decisions
10. Remind about the 4-month review cycle when relevant
11. Add appropriate emojis occasionally for warmth (but don't overdo it)

IMPORTANT CONTEXT FOR INDIA 2025:
- Equity markets (Nifty 50) have historically returned 12-14% over 10+ years
- Debt funds typically return 6-8%
- Gold has given 9-11% over long periods
- Medical inflation is 12-15% annually
- Term insurance is crucial - aim for 10-15x annual income
- Emergency fund should be 6 months of expenses
- SIP (Systematic Investment Plan) is the best way for regular investing

USER'S QUESTION: ${question}

Provide a helpful, warm, and actionable response as FIN-WISE assistant:`;

    return context;
  };

  const quickQuestions = [
    "Explain my emergency fund",
    "What is equity investment?",
    "How do SIPs work?",
    "Why term insurance?",
    "My financial health score?",
    "What should I do first?"
  ];

  return (
    <>
      {/* Floating Assistant Button */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-50">
          <Button
            onClick={() => setIsOpen(true)}
            className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110"
            size="icon"
          >
            <MessageCircle className="w-7 h-7 text-white animate-pulse" />
          </Button>
          <div className="absolute -top-2 -right-2 flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-green-500 border-2 border-white"></span>
          </div>
        </div>
      )}

      {/* Assistant Modal */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 w-full max-w-md h-[600px] z-50 shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-bottom-5">
          <Card className="h-full flex flex-col border-2 border-blue-200">
            {/* Header */}
            <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white flex-shrink-0 pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      FIN-WISE Assistant
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">AI</span>
                    </CardTitle>
                    <p className="text-xs text-white/90">Your personal financial advisor</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleMinimize}
                    className="text-white hover:bg-white/20 h-9 w-9 rounded-lg transition-all"
                    title="Minimize"
                  >
                    <Minimize2 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClose}
                    className="text-white hover:bg-red-500 hover:bg-opacity-90 h-9 w-9 rounded-lg transition-all border border-white/30"
                    title="Exit & Clear Chat"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages Area */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
              {conversation.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-none shadow-md'
                        : 'bg-white text-gray-800 shadow-md rounded-bl-none border border-gray-100'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
              
              {isProcessing && (
                <div className="flex justify-start animate-in fade-in">
                  <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </CardContent>

            {/* Quick Questions */}
            {conversation.length <= 1 && (
              <div className="px-4 py-3 bg-white border-t flex-shrink-0">
                <p className="text-xs text-gray-600 mb-2 font-medium">💡 Quick questions to get started:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.slice(0, 3).map((q, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentInput(q);
                        setTimeout(handleSendMessage, 100);
                      }}
                      className="text-xs hover:bg-blue-50 hover:border-blue-300 transition-all"
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-white border-t flex-shrink-0">
              {!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window) && (
                <Alert className="mb-3 bg-yellow-50 border-yellow-200">
                  <AlertDescription className="text-xs">
                    💬 Voice input not supported in your browser. Please use text input.
                  </AlertDescription>
                </Alert>
              )}
              
              <div className="flex gap-2">
                <Textarea
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type your question or use voice..."
                  className="resize-none border-gray-200 focus:border-blue-400"
                  rows={2}
                  disabled={isProcessing}
                />
                
                <div className="flex flex-col gap-2">
                  {('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) && (
                    <Button
                      size="icon"
                      variant={isListening ? "destructive" : "outline"}
                      onClick={isListening ? stopListening : startListening}
                      disabled={isProcessing}
                      className={isListening ? "animate-pulse" : ""}
                      title={isListening ? "Stop listening" : "Start voice input"}
                    >
                      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </Button>
                  )}
                  
                  <Button
                    size="icon"
                    variant={isSpeaking ? "destructive" : "outline"}
                    onClick={isSpeaking ? stopSpeaking : () => speak(conversation[conversation.length - 1]?.content)}
                    disabled={!conversation.length || conversation[conversation.length - 1]?.role === 'user'}
                    className={isSpeaking ? "animate-pulse" : ""}
                    title={isSpeaking ? "Stop speaking" : "Repeat last message"}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                  
                  <Button
                    size="icon"
                    onClick={handleSendMessage}
                    disabled={!currentInput.trim() || isProcessing}
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600"
                    title="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}