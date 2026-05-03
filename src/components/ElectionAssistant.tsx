import * as React from "react"
import Swal from "sweetalert2"
import { motion, AnimatePresence } from "motion/react"
import { 
  CheckCircle2, 
  Calendar, 
  UserPlus, 
  Vote, 
  Flag, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Info
} from "lucide-react"
import { cn } from "@/lib/utils"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const ELECTION_STEPS = [
  {
    id: "registration",
    title: "Voter Registration",
    icon: <UserPlus className="w-5 h-5" />,
    description: "The first step to making your voice heard is registering to vote.",
    details: "Registration deadlines vary by state, often ranging from 15 to 30 days before an election. Some states offer same-day registration.",
    timeline: "Ongoing (Check your local deadlines)",
    color: "bg-blue-500",
  },
  {
    id: "primaries",
    title: "Primaries & Caucuses",
    icon: <Users className="w-5 h-5" />,
    description: "States and parties choose their preferred candidates for the general election.",
    details: "Voters cast secret ballots in primaries, while caucuses involve local gatherings where participants discuss and openly vote for candidates.",
    timeline: "February – June (Election Year)",
    color: "bg-indigo-500",
  },
  {
    id: "conventions",
    title: "National Conventions",
    icon: <Flag className="w-5 h-5" />,
    description: "Parties officially nominate their candidates for President and Vice President.",
    details: "Delegates from across the country gather to finalize the party's platform and rally support for the chosen nominees.",
    timeline: "July – August (Election Year)",
    color: "bg-purple-500",
  },
  {
    id: "campaign",
    title: "General Election Campaign",
    icon: <Info className="w-5 h-5" />,
    description: "Candidates travel the country, participate in debates, and share their visions.",
    details: "This phase includes presidential debates and intense campaigning in 'swing states' where the vote could go either way.",
    timeline: "September – November (Election Year)",
    color: "bg-pink-500",
  },
  {
    id: "election-day",
    title: "Election Day",
    icon: <Vote className="w-5 h-5" />,
    description: "The big day! Citizens across the nation cast their final ballots.",
    details: "Held every four years on the Tuesday after the first Monday in November.",
    timeline: "Early November (Every 4 Years)",
    color: "bg-red-500",
  },
  {
    id: "college",
    title: "Electoral College",
    icon: <ShieldCheck className="w-5 h-5" />,
    description: "Electors meet in their states to cast their votes for President and Vice President.",
    details: "While the popular vote reflects the people's choice, the Electoral College technically elects the President based on state-assigned electors.",
    timeline: "December (Election Year)",
    color: "bg-orange-500",
  },
  {
    id: "inauguration",
    title: "Inauguration Day",
    icon: <CheckCircle2 className="w-5 h-5" />,
    description: "The newly elected President and Vice President are sworn into office.",
    details: "The ceremony takes place at the U.S. Capitol, marking the peaceful transfer of power.",
    timeline: "January 20th",
    color: "bg-green-500",
  },
]

export default function ElectionAssistant() {
  const [activeStep, setActiveStep] = React.useState(ELECTION_STEPS[0].id)
  const currentStepIndex = ELECTION_STEPS.findIndex(s => s.id === activeStep)
  const progressPercent = ((currentStepIndex + 1) / ELECTION_STEPS.length) * 100

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/20 flex flex-col">
      {/* Header Navigation */}
      <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">V</div>
          <span className="font-semibold tracking-tight text-xl">VoteAssist 2024</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
          <a href="#" className="text-blue-600 border-b-2 border-blue-600 h-16 flex items-center transition-all">Election Timeline</a>
          <a href="#" className="hover:text-slate-900 h-16 flex items-center transition-colors">Registration Help</a>
          <a href="#" className="hover:text-slate-900 h-16 flex items-center transition-colors">Polling Places</a>
        </nav>
        <div className="md:hidden">
           <Badge variant="outline" className="border-slate-200 text-slate-400">Menu</Badge>
        </div>
      </header>

      {/* Hero / Hero Sub-header section from design */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Election Journey</h1>
            <p className="text-slate-500">Follow these critical steps to ensure your voice is heard this year.</p>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-8">
        
        {/* Left Section: Interactive Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-4 relative">
          {/* Vertical Line Decorator */}
          <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-slate-200 hidden md:block" />

          {ELECTION_STEPS.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;
            const isUpcoming = idx > currentStepIndex;

            return (
              <motion.div
                key={step.id}
                initial={false}
                animate={{ scale: isActive ? 1.02 : 1 }}
                className="relative"
              >
                <div 
                  onClick={() => setActiveStep(step.id)}
                  className={cn(
                    "relative flex flex-col md:flex-row gap-6 p-6 rounded-2xl border transition-all cursor-pointer",
                    isActive 
                      ? "bg-blue-50 border-blue-200 shadow-sm" 
                      : isCompleted
                      ? "bg-white border-slate-200 shadow-sm opacity-90"
                      : "bg-white border-slate-100 opacity-60 grayscale-[0.5]"
                  )}
                >
                  <div className={cn(
                    "z-10 w-12 h-12 rounded-full flex items-center justify-center text-white ring-4 ring-white shrink-0 mx-auto md:mx-0",
                    isActive ? "bg-blue-600 ring-offset-2" : isCompleted ? "bg-green-500" : "bg-slate-100 text-slate-400"
                  )}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span className="font-bold">0{idx + 1}</span>
                    )}
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-2">
                      <h3 className={cn(
                        "font-bold text-lg",
                        isActive ? "text-slate-900" : isUpcoming ? "text-slate-400" : "text-slate-800"
                      )}>
                        {step.title}
                      </h3>
                      <Badge className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded",
                        isActive 
                          ? "bg-blue-100 text-blue-600 hover:bg-blue-100" 
                          : isCompleted 
                          ? "bg-green-100 text-green-600 hover:bg-green-100" 
                          : "bg-slate-100 text-slate-400 hover:bg-slate-100"
                      )}>
                        {isActive ? "IN PROGRESS" : isCompleted ? "COMPLETED" : "UPCOMING"}
                      </Badge>
                    </div>
                    {isActive && (
                      <p className="text-sm text-blue-600 mt-1 font-medium italic mb-2">
                        {step.timeline}
                      </p>
                    )}
                    <p className={cn(
                      "text-sm mt-2",
                      isActive ? "text-slate-600" : "text-slate-500"
                    )}>
                      {step.description}
                    </p>
                    
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-blue-100"
                      >
                        <p className="text-sm text-slate-600 leading-relaxed italic">
                          {step.details}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 justify-between items-center w-full">
                           <div className="flex gap-2">
                             <LiquidButton variant="liquid" size="sm" className="bg-blue-600 text-white border-blue-600 text-xs py-1 h-8">
                                Take Action
                             </LiquidButton>
                             <LiquidButton variant="cool" size="sm" className="text-xs py-1 h-8 text-slate-600 border-slate-200">
                                Learn More
                             </LiquidButton>
                           </div>
                           <div className="flex gap-2">
                             <LiquidButton 
                               variant="cool" 
                               size="sm" 
                               className="text-xs py-1 h-8 text-slate-600 border-slate-200 disabled:opacity-50"
                               onClick={(e) => {
                                 e.stopPropagation();
                                 if (idx > 0) setActiveStep(ELECTION_STEPS[idx - 1].id);
                               }}
                               disabled={idx === 0}
                             >
                                Previous Step
                             </LiquidButton>
                             <LiquidButton 
                               variant="liquid" 
                               size="sm" 
                               className="bg-slate-800 text-white border-slate-800 text-xs py-1 h-8 disabled:opacity-50"
                               onClick={(e) => {
                                 e.stopPropagation();
                                 if (idx < ELECTION_STEPS.length - 1) setActiveStep(ELECTION_STEPS[idx + 1].id);
                               }}
                               disabled={idx === ELECTION_STEPS.length - 1}
                             >
                                Next Step
                             </LiquidButton>
                           </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Right Section: Assistant Sidebar */}
        <div className="lg:col-span-5 flex flex-col h-full min-h-[600px]">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col h-full sticky top-24">
            {/* Sidebar Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex-shrink-0 border-2 border-white/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold">Civic Guide</h4>
                <p className="text-xs text-blue-300">Online • Fast & Neutral</p>
              </div>
            </div>

            {/* Chat/Assistant Content */}
            <div className="flex-1 p-6 space-y-4 bg-slate-50/20 overflow-y-auto">
              <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-slate-200 text-sm shadow-sm text-slate-600">
                Hello! I'm here to help you navigate the 2024 election cycle. 
              </div>
              <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-slate-200 text-sm shadow-sm text-slate-700">
                Currently, we are focusing on <strong className="text-blue-600 font-bold">{ELECTION_STEPS[currentStepIndex].title}</strong>. 
                {ELECTION_STEPS[currentStepIndex].id === 'registration' 
                  ? " Would you like to check your registration status or find local deadline information?" 
                  : ` Would you like more specific details about this phase?`}
              </div>
              
              <div className="pt-4 space-y-2">
                <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-blue-500 transition-all text-sm font-medium group text-slate-700">
                  <span>Explore {ELECTION_STEPS[currentStepIndex].title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-blue-500 transition-all text-sm font-medium group text-slate-700">
                  <span>View Full Requirements</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                </button>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 border-t border-slate-200 bg-white">
              <LiquidButton 
                variant="liquid" 
                className="w-full py-7 bg-blue-600 text-white rounded-2xl font-bold text-base shadow-[0_8px_30px_rgb(37,99,235,0.3)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.5)] transition-all flex items-center justify-center gap-2"
                onClick={() => Swal.fire({
                  title: 'Success',
                  text: 'Voted successfully!',
                  icon: 'success',
                  confirmButtonColor: '#2563eb'
                })}
              >
                Register To Vote Now
                <Vote className="w-5 h-5" />
              </LiquidButton>
              <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em] font-bold">
                Independent Non-Partisan Resource
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* FAQ / Simple Accordion Section */}
      <section className="bg-white border-t border-slate-200 py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 mb-12">
            <h2 className="text-2xl font-bold tracking-tight">Voter Resources</h2>
            <p className="text-slate-500">Essential information for common queries.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-2">
            {[
              { q: "Can I vote if I'll be 18 on election day?", a: "Yes, in most states you can register if you will be 18 by election day." },
              { q: "What is an absentee ballot?", a: "A ballot cast by someone who is unable to attend the polling station." },
              { q: "How do I find my polling place?", a: "Check your local Board of Elections website for official addresses." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-slate-200 rounded-xl overflow-hidden px-4">
                <AccordionTrigger className="text-slate-700 hover:text-blue-600 text-left font-semibold py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Status Footer */}
      <footer className="h-14 bg-white border-t border-slate-200 px-8 flex flex-col md:flex-row items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest gap-2">
        <div className="flex gap-8">
          <span>Days until Election: 184</span>
          <span>Registered Users: 2.1M</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3 h-3" />
          <span>© 2024 Election Transparency Initiative</span>
        </div>
      </footer>
    </div>
  )
}
