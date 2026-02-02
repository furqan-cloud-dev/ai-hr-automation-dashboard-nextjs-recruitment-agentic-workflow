'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Upload, Loader2 } from 'lucide-react'; // Added Loader2 for loading state
import LinkedInJobView from './LinkedInJobView';
import { validateName, validateEmail } from '@/lib/validation';
import { submitApplicationAction, scheduleInterviewAction } from '@/actions';
import type { JobApplication, Message, UserData, StepType, TimeSlot } from '@/models/models';

import { CalendarWithTime, InterviewSlot } from "@/components/CalendarWithTime"


interface ApplicationViewProps {
  jobId: string;
  jobApplication: JobApplication;
}

export default function ApplicationView({ jobId, jobApplication }: ApplicationViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! Welcome to our AI-powered application assistant. To get started, please tell me your full name.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<{name: string, email: string, cvFile: File | null, interviewSlot: string}>({ 
    name: '', 
    email: '', 
    cvFile: null,
    interviewSlot: '' 
  });
  const [currentStep, setCurrentStep] = useState<string>('name');
  const [evaluationScore, setEvaluationScore] = useState<number | null>(null);
  
  // Fix: Added specific types to refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setMessages(prev => [...prev, { role: 'assistant', content: '❌ Please upload a PDF file only.' }]);
      return;
    }

    setUserData(prev => ({ ...prev, resume: file }));
    setMessages(prev => [...prev, { role: 'user', content: `📄 Uploaded: ${file.name}` }]);
    
    setCurrentStep('evaluating');
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append('job_id', jobId);
      formData.append('name', userData.name);
      formData.append('email', userData.email);
      formData.append('cv_file', file);

      const result = await submitApplicationAction(formData);
      setEvaluationScore(result.score);
      
      if (result.score >= 70) {
        setMessages(prev => [...prev, { role: 'assistant', content: `🎉 Congrats!, You are a good match for this job role!. Let's schedule an interview. Select a date and time range for your best availability` }]);
        setCurrentStep('scheduling');
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: `Thank you. Your score was ${result.score}. We will keep your profile on file.` }]);
        setCurrentStep('complete');
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: '❌ Error processing application.' }]);
      setCurrentStep('resume');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return;

    const inputValue = input;
    setMessages(prev => [...prev, { role: 'user', content: inputValue }]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      let response = '';
      if (currentStep === 'name') {
        if (validateName(inputValue)) {
          setUserData(prev => ({ ...prev, name: inputValue }));
          response = `Nice to meet you, ${inputValue}! Now, I need your email for any future communication`;
          setCurrentStep('email');
        } else {
          response = '❌ Please enter a valid name.';
        }
      } else if (currentStep === 'email') {
        if (validateEmail(inputValue)) {
          setUserData(prev => ({ ...prev, email: inputValue }));
          response = 'Great! Got your email. Please upload your resume (PDF).';
          setCurrentStep('resume');
        } else {
          response = '❌ Please enter a valid email address.';
        }
      }
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 800);
  };

  // This function receives the event data from the child component
  const handleSlotSelection = (slot: InterviewSlot) => {
    console.log("Main Page received slot:", slot);
    
    // Example: Triggering an AI response or updating chat state
    // append({ role: 'user', content: `I've selected ${slot.formattedDate} from ${slot.startTime} to ${slot.endTime}` });
    
    // alert(`Slot confirmed for ${slot.formattedDate} at ${slot.startTime}`);
    const interviewSlot = `Date: ${slot.formattedDate} TimeRange: ${slot.startTime}` 
    setUserData(prev => ({ ...prev, interviewSlot: interviewSlot }));
    setMessages(prev => [...prev, { role: 'assistant', content: `Thank you. Your application is in process. We will update you soon..! Best wishes for the next step ` }]);
    setCurrentStep('complete');
  };

  return (
    <main className="flex h-screen bg-white">
        <div className="flex h-screen bg-gray-100 border-[10px] border-solid border-gray-300">
        {/* Left Section - Chat Interface */}
        <div className="flex flex-col w-full max-w-2xl border-r">
          <div className="p-4 border-b bg-blue-600 text-white">
            <h2 className="font-bold text-lg">AI Application Assistant</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {currentStep === 'scheduling' && !isLoading && (
              <div className="flex w-full justify-end">
                <CalendarWithTime onSelectSlot={handleSlotSelection} />
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t bg-gray-50">
            {currentStep === 'resume' && !userData.cvFile && (
              <div className="mb-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".pdf" 
                  onChange={handleFileUpload} 
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Upload size={18} /> Upload Resume (PDF)
                </button>
              </div>
            )}
            
            {(currentStep === 'name' || currentStep === 'email') && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  onClick={handleSubmit}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Send size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Job Details */}
        <div className="hidden lg:block flex-1 overflow-y-auto">
          <LinkedInJobView jobApplication={jobApplication} />
        </div>
      </div>
    </main>
  );
}
