import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Clock, 
  Award, 
  Bookmark, 
  BookmarkCheck,
  RotateCcw, 
  Sliders, 
  Eye, 
  EyeOff, 
  Search, 
  Info, 
  FileText, 
  GraduationCap, 
  Sparkles,
  ArrowRight,
  Home,
  Check,
  Award as AwardIcon
} from 'lucide-react';
import { examQuestions, examSections } from './data/questions';
import { measuresQuestions, measuresSections } from './data/measures_questions';

type PaperType = 'paper1' | 'paper2';
type ViewType = 'home' | 'exam';

export default function App() {
  // --- View State ---
  const [view, setView] = useState<ViewType>(() => {
    const saved = localStorage.getItem('mktg_active_view');
    return (saved as ViewType) || 'home';
  });

  // --- Selected Paper State ---
  const [activePaper, setActivePaper] = useState<PaperType>(() => {
    const saved = localStorage.getItem('mktg_active_paper');
    return (saved as PaperType) || 'paper1';
  });

  // --- States for Paper 1 ---
  const [answersP1, setAnswersP1] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('mktg_exam_answers_p1');
    return saved ? JSON.parse(saved) : {};
  });
  const [writtenAnswersP1, setWrittenAnswersP1] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('mktg_exam_written_answers_p1');
    return saved ? JSON.parse(saved) : {};
  });
  const [flaggedP1, setFlaggedP1] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('mktg_exam_flagged_p1');
    return saved ? JSON.parse(saved) : {};
  });
  const [selfGradesP1, setSelfGradesP1] = useState<Record<number, 'correct' | 'incorrect'>>(() => {
    const saved = localStorage.getItem('mktg_exam_self_grades_p1');
    return saved ? JSON.parse(saved) : {};
  });
  const [revealedAnswersP1, setRevealedAnswersP1] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('mktg_exam_revealed_p1');
    return saved ? JSON.parse(saved) : {};
  });
  const [submittedP1, setSubmittedP1] = useState<boolean>(() => {
    const saved = localStorage.getItem('mktg_exam_submitted_p1');
    return saved ? JSON.parse(saved) : false;
  });

  // --- States for Paper 2 ---
  const [answersP2, setAnswersP2] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('mktg_exam_answers_p2');
    return saved ? JSON.parse(saved) : {};
  });
  const [writtenAnswersP2, setWrittenAnswersP2] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('mktg_exam_written_answers_p2');
    return saved ? JSON.parse(saved) : {};
  });
  const [flaggedP2, setFlaggedP2] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('mktg_exam_flagged_p2');
    return saved ? JSON.parse(saved) : {};
  });
  const [selfGradesP2, setSelfGradesP2] = useState<Record<number, 'correct' | 'incorrect'>>(() => {
    const saved = localStorage.getItem('mktg_exam_self_grades_p2');
    return saved ? JSON.parse(saved) : {};
  });
  const [revealedAnswersP2, setRevealedAnswersP2] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('mktg_exam_revealed_p2');
    return saved ? JSON.parse(saved) : {};
  });
  const [submittedP2, setSubmittedP2] = useState<boolean>(() => {
    const saved = localStorage.getItem('mktg_exam_submitted_p2');
    return saved ? JSON.parse(saved) : false;
  });

  // --- Shared states ---
  const [isStudyMode, setIsStudyMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('mktg_exam_study_mode');
    return saved ? JSON.parse(saved) : false;
  });

  // Modals & Alert Triggers
  const [showImbecileWarning, setShowImbecileWarning] = useState<boolean>(false);
  const [showScoreModal, setShowScoreModal] = useState<boolean>(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSectionFilter, setSelectedSectionFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ANSWERED' | 'UNANSWERED' | 'FLAGGED'>('ALL');

  // Exam Meta (Separate Start times to avoid clock reset issues when switching)
  const [startTimeP1] = useState<number>(() => Date.now());
  const [startTimeP2] = useState<number>(() => Date.now());
  const [elapsedTimeP1, setElapsedTimeP1] = useState<number>(0);
  const [elapsedTimeP2, setElapsedTimeP2] = useState<number>(0);

  // Refs
  const questionRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Active dataset variables
  const isP1 = activePaper === 'paper1';
  const currentQuestions = isP1 ? examQuestions : measuresQuestions;
  const currentSections = isP1 ? examSections : measuresSections;
  
  // Paper 1 hooks
  const answers = isP1 ? answersP1 : answersP2;
  const setAnswers = isP1 ? setAnswersP1 : setAnswersP2;
  const writtenAnswers = isP1 ? writtenAnswersP1 : writtenAnswersP2;
  const setWrittenAnswers = isP1 ? setWrittenAnswersP1 : setWrittenAnswersP2;
  const flagged = isP1 ? flaggedP1 : flaggedP2;
  const setFlagged = isP1 ? setFlaggedP1 : setFlaggedP2;
  const selfGrades = isP1 ? selfGradesP1 : selfGradesP2;
  const setSelfGrades = isP1 ? setSelfGradesP1 : setSelfGradesP2;
  const revealedAnswers = isP1 ? revealedAnswersP1 : revealedAnswersP2;
  const setRevealedAnswers = isP1 ? setRevealedAnswersP1 : setRevealedAnswersP2;
  const submitted = isP1 ? submittedP1 : submittedP2;
  const setSubmitted = isP1 ? setSubmittedP1 : setSubmittedP2;
  const elapsedTime = isP1 ? elapsedTimeP1 : elapsedTimeP2;

  // Save states to localStorage
  useEffect(() => {
    localStorage.setItem('mktg_active_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('mktg_active_paper', activePaper);
  }, [activePaper]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_answers_p1', JSON.stringify(answersP1));
  }, [answersP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_written_answers_p1', JSON.stringify(writtenAnswersP1));
  }, [writtenAnswersP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_flagged_p1', JSON.stringify(flaggedP1));
  }, [flaggedP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_self_grades_p1', JSON.stringify(selfGradesP1));
  }, [selfGradesP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_revealed_p1', JSON.stringify(revealedAnswersP1));
  }, [revealedAnswersP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_submitted_p1', JSON.stringify(submittedP1));
  }, [submittedP1]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_answers_p2', JSON.stringify(answersP2));
  }, [answersP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_written_answers_p2', JSON.stringify(writtenAnswersP2));
  }, [writtenAnswersP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_flagged_p2', JSON.stringify(flaggedP2));
  }, [flaggedP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_self_grades_p2', JSON.stringify(selfGradesP2));
  }, [selfGradesP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_revealed_p2', JSON.stringify(revealedAnswersP2));
  }, [revealedAnswersP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_submitted_p2', JSON.stringify(submittedP2));
  }, [submittedP2]);

  useEffect(() => {
    localStorage.setItem('mktg_exam_study_mode', JSON.stringify(isStudyMode));
  }, [isStudyMode]);

  // Timer effect
  useEffect(() => {
    let interval: any;
    if (!submittedP1) {
      interval = setInterval(() => {
        setElapsedTimeP1(Math.floor((Date.now() - startTimeP1) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTimeP1, submittedP1]);

  useEffect(() => {
    let interval: any;
    if (!submittedP2) {
      interval = setInterval(() => {
        setElapsedTimeP2(Math.floor((Date.now() - startTimeP2) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTimeP2, submittedP2]);

  // Handle MCQ selection
  const handleSelectMCQ = (questionId: number, value: string) => {
    if (submitted && !isStudyMode) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // Handle True/False click
  const handleSelectTF = (questionId: number, choice: 'true' | 'false') => {
    if (submitted && !isStudyMode) return;
    setAnswers(prev => ({ ...prev, [questionId]: choice }));
  };

  // Toggle Flag question
  const toggleFlag = (questionId: number) => {
    setFlagged(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  // Toggle Show Individual Answer
  const toggleRevealAnswer = (questionId: number) => {
    setRevealedAnswers(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  // Handle Written Answer Text
  const handleWrittenChange = (questionId: number, text: string) => {
    setWrittenAnswers(prev => ({ ...prev, [questionId]: text }));
  };

  // Handle self-grading of short/calculation questions
  const handleSelfGrade = (questionId: number, grade: 'correct' | 'incorrect') => {
    setSelfGrades(prev => ({ ...prev, [questionId]: grade }));
  };

  // Auto-gradable questions count (30 MCQs + 10 T/Fs = 40 total)
  const autoGradableQuestions = currentQuestions.filter(q => q.type === 'mcq' || q.type === 'tf');
  const totalAutoGradable = autoGradableQuestions.length;

  const answeredAutoCount = autoGradableQuestions.filter(q => answers[q.id] !== undefined).length;
  const isFullyAnswered = answeredAutoCount === totalAutoGradable;

  // Calculate Scores
  const calculateScores = () => {
    let mcqScore = 0;
    let tfScore = 0;
    let selfGradedScore = 0;

    currentQuestions.forEach(q => {
      if (q.type === 'mcq') {
        if (answers[q.id] === q.correctAnswer) {
          mcqScore += q.marks;
        }
      } else if (q.type === 'tf') {
        if (answers[q.id] === q.correctAnswer) {
          tfScore += q.marks;
        }
      } else if (q.type === 'short' || q.type === 'calculation') {
        if (selfGrades[q.id] === 'correct') {
          selfGradedScore += q.marks;
        }
      }
    });

    const combinedAuto = mcqScore + tfScore;
    const totalPossibleSelfGraded = currentQuestions
      .filter(q => q.type === 'short' || q.type === 'calculation')
      .reduce((sum, q) => sum + q.marks, 0);

    const overallScore = combinedAuto + selfGradedScore;
    const grandTotal = 120; // Maximum marks

    return {
      mcqScore,
      tfScore,
      combinedAuto,
      selfGradedScore,
      overallScore,
      grandTotal,
      totalPossibleSelfGraded
    };
  };

  const scoreDetails = calculateScores();

  // Scroll to question helper
  const scrollToQuestion = (id: number) => {
    const el = questionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add temporary highlight effect
      el.classList.add('ring-2', 'ring-[#7b2d00]', 'ring-offset-2');
      setTimeout(() => {
        el.classList.remove('ring-2', 'ring-[#7b2d00]', 'ring-offset-2');
      }, 1500);
    }
  };

  // Trigger celebration
  const triggerCelebration = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
    // Double burst
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.5 }
      });
    }, 400);
  };

  // Handle Exam Submission
  const handleSubmitExam = () => {
    if (!isFullyAnswered) {
      // Trigger the cheeky warning as requested
      setShowImbecileWarning(true);
      return;
    }

    setSubmitted(true);
    setShowScoreModal(true);
    triggerCelebration();
  };

  // Skip warning and force submit
  const forceSubmit = () => {
    setShowImbecileWarning(false);
    setSubmitted(true);
    setShowScoreModal(true);
    triggerCelebration();
  };

  // Reset exam completely
  const handleResetExam = () => {
    if (window.confirm("Are you sure you want to reset the current exam paper? This will erase all your current answers, notes, and progress.")) {
      setAnswers({});
      setWrittenAnswers({});
      setFlagged({});
      setSelfGrades({});
      setRevealedAnswers({});
      setSubmitted(false);
      setShowScoreModal(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Filter questions based on criteria
  const filteredQuestions = currentQuestions.filter(q => {
    // Section match
    if (selectedSectionFilter !== 'ALL' && q.section !== selectedSectionFilter) {
      return false;
    }
    // Search query match
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const textMatch = q.questionText.toLowerCase().includes(query);
      const numMatch = q.qNumText.toLowerCase().includes(query);
      if (!textMatch && !numMatch) return false;
    }
    // Status filter match
    if (statusFilter === 'ANSWERED') {
      if (q.type === 'mcq' || q.type === 'tf') {
        return answers[q.id] !== undefined;
      } else {
        return writtenAnswers[q.id] !== undefined && writtenAnswers[q.id].trim() !== '';
      }
    }
    if (statusFilter === 'UNANSWERED') {
      if (q.type === 'mcq' || q.type === 'tf') {
        return answers[q.id] === undefined;
      } else {
        return writtenAnswers[q.id] === undefined || writtenAnswers[q.id].trim() === '';
      }
    }
    if (statusFilter === 'FLAGGED') {
      return !!flagged[q.id];
    }

    return true;
  });

  // Calculate stats
  const totalQuestions = currentQuestions.length;
  const answeredCount = currentQuestions.filter(q => {
    if (q.type === 'mcq' || q.type === 'tf') return answers[q.id] !== undefined;
    return writtenAnswers[q.id] !== undefined && writtenAnswers[q.id].trim() !== '';
  }).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  // Stats for the Home screen cards
  const getPaperStats = (paper: PaperType) => {
    const qList = paper === 'paper1' ? examQuestions : measuresQuestions;
    const ansList = paper === 'paper1' ? answersP1 : answersP2;
    const writtenList = paper === 'paper1' ? writtenAnswersP1 : writtenAnswersP2;
    const isSub = paper === 'paper1' ? submittedP1 : submittedP2;

    const total = qList.length;
    const answered = qList.filter(q => {
      if (q.type === 'mcq' || q.type === 'tf') return ansList[q.id] !== undefined;
      return writtenList[q.id] !== undefined && writtenList[q.id].trim() !== '';
    }).length;

    // Calculate score
    let autoScore = 0;
    qList.forEach(q => {
      if (q.type === 'mcq' || q.type === 'tf') {
        if (ansList[q.id] === q.correctAnswer) autoScore += q.marks;
      }
    });

    return {
      total,
      answered,
      percent: Math.round((answered / total) * 100),
      isSubmitted: isSub,
      autoScore
    };
  };

  const p1Stats = getPaperStats('paper1');
  const p2Stats = getPaperStats('paper2');

  // Format Elapsed Time
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h > 0 ? h + 'h ' : ''}${m}m ${s}s`;
  };

  return (
    <div className="min-h-screen bg-[#fdf8f0] text-[#1a1209] font-['Source_Serif_4',_Georgia,_serif] selection:bg-[#7b2d00]/10 selection:text-[#7b2d00]">
      
      {/* ── CENTRAL WELCOME HERO BANNER (COMMON) ── */}
      <header className="relative bg-[#7b2d00] text-white py-12 px-6 overflow-hidden shadow-md">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,#fff_20px,#fff_40px)]" />
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-black/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-center md:text-left space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-amber-200">
              <GraduationCap className="w-3.5 h-3.5" />
              Syllabus Study &amp; Assessment Hub
            </div>
            <h1 className="font-['Playfair_Display',_serif] text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Marketing in the IT Sector
            </h1>
            <p className="text-amber-100/90 text-sm md:text-base font-light">
              Interactive academic portal prepared by <strong className="text-white">Joshua Muwanguzi</strong>. Practice with automatic grading, explanation sheets, and full time-keeping modes.
            </p>
          </div>

          <div className="flex gap-3">
            {view === 'exam' && (
              <button
                type="button"
                onClick={() => setView('home')}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Home className="w-3.5 h-3.5" />
                Main Dashboard
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── RENDER LANDING HOME HUB ── */}
      {view === 'home' ? (
        <div className="max-w-5xl mx-auto px-4 py-12 space-y-12 animate-fade-in">
          
          {/* Welcome Intro Section */}
          <div className="text-center space-y-3">
            <h2 className="font-['Playfair_Display',_serif] text-3xl font-extrabold text-[#7b2d00]">
              Select Your Exam Paper Option
            </h2>
            <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
              Choose either of the comprehensive exam options below. Your progress, elapsed timing, and choices are stored automatically in your browser's local cache.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* CARD 1: OPTION A */}
            <div className="bg-white border-2 border-[#c8a96e]/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#7b2d00]/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-[#7b2d00]/10 text-[#7b2d00] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full font-mono">
                    Option A (Paper 1)
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>3 Hours</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-['Playfair_Display',_serif] text-2xl font-bold text-[#7b2d00]">
                    Marketing Foundations &amp; Strategies
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    A thorough paper examining the definition, importance, and historical evolution of marketing, traditional outdoor and print channels, digital SEO and content marketing.
                  </p>
                </div>

                {/* Topics Covered Bullets */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-gray-400 block">Syllabus Highlights:</span>
                  <div className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-600" />
                      <span>Social vs Managerial process</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-600" />
                      <span>Traditional (Outdoor, Print)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-600" />
                      <span>Digital channels (SEO, SEM)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-600" />
                      <span>Affiliate &amp; Content Marketing</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-gray-500">Progress:</span>
                    <span className="text-[#7b2d00]">{p1Stats.percent}% Complete</span>
                  </div>
                  <div className="w-full bg-[#f5ede0] rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-[#7b2d00] h-full rounded-full transition-all duration-500"
                      style={{ width: `${p1Stats.percent}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-gray-400 font-mono block">
                    {p1Stats.answered} of {p1Stats.total} Questions logged
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                {p1Stats.isSubmitted ? (
                  <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                    <AwardIcon className="w-4 h-4" />
                    <span>Graded: {p1Stats.autoScore}/50 MCQ Marks</span>
                  </div>
                ) : (
                  <span className="text-xs text-amber-600 font-medium">Not submitted yet</span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActivePaper('paper1');
                    setView('exam');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-[#7b2d00] text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#7b2d00]/95 transition-all shadow-sm"
                >
                  <span>Start / Resume</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* CARD 2: OPTION B */}
            <div className="bg-white border-2 border-[#c8a96e]/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#7b2d00]/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full font-mono">
                    Option B (Paper 2)
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>3 Hours</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-['Playfair_Display',_serif] text-2xl font-bold text-[#7b2d00]">
                    The 5 Ps, Tech, Benefits &amp; Limits
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    An in-depth assessment testing core concepts of the 5 Ps of Marketing, campaign success criteria, marketing technology types (CRM, Analytics), and the benefits vs limitations.
                  </p>
                </div>

                {/* Topics Covered Bullets */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-gray-400 block">Syllabus Highlights:</span>
                  <div className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-600" />
                      <span>Product, Price, Place, Promo, People</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-600" />
                      <span>MarTech &amp; CRM Tools</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-600" />
                      <span>Audience/Inward/Outward Education</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-600" />
                      <span>Oversaturation &amp; Cost analysis</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-gray-500">Progress:</span>
                    <span className="text-amber-700">{p2Stats.percent}% Complete</span>
                  </div>
                  <div className="w-full bg-[#f5ede0] rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${p2Stats.percent}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-gray-400 font-mono block">
                    {p2Stats.answered} of {p2Stats.total} Questions logged
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                {p2Stats.isSubmitted ? (
                  <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                    <AwardIcon className="w-4 h-4" />
                    <span>Graded: {p2Stats.autoScore}/50 MCQ Marks</span>
                  </div>
                ) : (
                  <span className="text-xs text-amber-600 font-medium">Not submitted yet</span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActivePaper('paper2');
                    setView('exam');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-amber-650 transition-all shadow-sm"
                >
                  <span>Start / Resume</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

          {/* Academic Portal Meta Info Details */}
          <div className="bg-[#f5ede0] rounded-2xl p-6 border border-[#c8a96e]/30 space-y-4">
            <h3 className="font-['Playfair_Display',_serif] text-xl font-bold text-[#7b2d00] flex items-center gap-2">
              <Info className="w-5 h-5 text-[#b8860b]" />
              Marketing Candidate Information Desk
            </h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              These papers represent a complete, functional test series on **Marketing in the IT Sector**. By completing both papers, you cover 100% of the concepts, traditional vs. digital channels, MarTech applications, and strategic calculations. We highly recommend using <strong>"Study Mode"</strong> first to view textbook solution explanations, and then testing recall with <strong>"Exam Mode"</strong>.
            </p>
          </div>

        </div>
      ) : (
        /* ── RENDER ACTIVE EXAM PAPER VIEW ── */
        <div>
          {/* ── STICKY TOP STATUS / PROGRESS BAR ── */}
          <div className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#c8a96e]/30 shadow-md transition-all">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
              
              {/* Progress Indicators */}
              <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                <div className="w-full bg-[#f5ede0] rounded-full h-2.5 overflow-hidden border border-[#c8a96e]/20">
                  <div 
                    className="bg-[#7b2d00] h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="shrink-0 text-xs font-semibold text-[#7b2d00] whitespace-nowrap bg-[#f5ede0] px-2 py-1 rounded-md">
                  {answeredCount}/{totalQuestions} Answered ({progressPercent}%)
                </div>
                <div className="shrink-0 text-xs font-mono font-bold text-[#b8860b] bg-[#f5ede0] border border-[#c8a96e]/20 px-2.5 py-1 rounded-md flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#7b2d00]" />
                  <span>Time: {formatTime(elapsedTime)}</span>
                </div>
              </div>

              {/* Toggle Modes */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-[#f5ede0] p-1 rounded-lg border border-[#c8a96e]/30">
                  <button
                    type="button"
                    onClick={() => setIsStudyMode(false)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      !isStudyMode 
                        ? 'bg-[#7b2d00] text-white shadow-sm' 
                        : 'text-[#7b2d00] hover:bg-[#7b2d00]/5'
                    }`}
                    title="Hide solutions and correct answers until you click Submit."
                  >
                    Exam Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsStudyMode(true)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                      isStudyMode 
                        ? 'bg-[#7b2d00] text-white shadow-sm' 
                        : 'text-[#7b2d00] hover:bg-[#7b2d00]/5'
                    }`}
                    title="Get instant correct/incorrect visual feedback and look up explanations."
                  >
                    <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
                    Study Mode
                  </button>
                </div>

                {/* Quick Reset Button */}
                <button
                  onClick={handleResetExam}
                  className="p-2 text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200 transition-colors"
                  title="Reset current answer sheet"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 py-8">
            
            {/* Academic Notice / Directions */}
            <div className="bg-[#f5ede0] border-2 border-[#c8a96e] rounded-xl p-6 mb-8 shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="bg-[#7b2d00] text-white p-3 rounded-lg shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-['Playfair_Display',_serif] text-xl font-bold text-[#7b2d00] mb-2">Instructions to Candidates</h2>
                  <ol className="list-decimal pl-5 space-y-1.5 text-sm md:text-base leading-relaxed text-[#4a3622]">
                    <li>This exam covers <strong className="text-[#7b2d00]">all foundational topics</strong> from {isP1 ? 'your core Marketing Foundations & Strategies syllabus.' : 'the 5 Ps, Technology, Benefits & Limitations of Marketing syllabus.'}</li>
                    <li>Ensure you answer <strong className="text-[#7b2d00]">ALL questions</strong> in every section.</li>
                    <li>For multiple-choice questions (MCQs), select the single best answer. For True/False, select either True or False.</li>
                    <li>For short-answer and computational questions, write down your working/steps. If in <strong className="text-[#7b2d00]">Study Mode</strong>, you can use "Show Answer Solution" instantly; in <strong className="text-[#7b2d00]">Exam Mode</strong>, you can self-evaluate your written steps after final submission.</li>
                    <li>Use the floating/docked <strong className="text-[#7b2d00]">Submit &amp; Get Score</strong> button once you finish the exam to obtain a certificate and thorough solution breakdown.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Dashboard Grid Layout (Sidebar Nav + Questions List) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT SIDE: SEARCH, FILTERS, AND QUESTION QUICK-NAVIGATOR (COL-SPAN-4) */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[74px] max-h-[calc(100vh-100px)] overflow-y-auto pr-1">
                
                {/* Back to Home Button */}
                <button
                  type="button"
                  onClick={() => setView('home')}
                  className="w-full py-2.5 bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/30 text-amber-800 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <Home className="w-4 h-4" />
                  ← Change Paper / Back to Home
                </button>

                {/* Filter Card */}
                <div className="bg-white border border-[#c8a96e]/30 rounded-xl p-5 shadow-sm space-y-4">
                  <h3 className="font-['Playfair_Display',_serif] font-bold text-lg text-[#7b2d00] flex items-center gap-2">
                    <Sliders className="w-4.5 h-4.5 text-[#b8860b]" />
                    Filter &amp; Search Portal
                  </h3>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search questions or keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-[#fdf8f0]/40 focus:outline-none focus:ring-1 focus:ring-[#7b2d00] focus:border-[#7b2d00]"
                    />
                  </div>

                  {/* Select Section Filter */}
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-500">View Section</label>
                    <select
                      value={selectedSectionFilter}
                      onChange={(e) => setSelectedSectionFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#7b2d00]"
                    >
                      <option value="ALL">All Sections (A, B, C, D)</option>
                      <option value="A">Section A (MCQs — 30 Marks)</option>
                      <option value="B">Section B (True/False — 20 Marks)</option>
                      <option value="C">Section C (Short Answers — 30 Marks)</option>
                      <option value="D">Section D (Calculations — 40 Marks)</option>
                    </select>
                  </div>

                  {/* Filter by answered status */}
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-500">Status</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['ALL', 'ANSWERED', 'UNANSWERED', 'FLAGGED'] as const).map((filterOpt) => (
                        <button
                          key={filterOpt}
                          type="button"
                          onClick={() => setStatusFilter(filterOpt)}
                          className={`px-2 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                            statusFilter === filterOpt
                              ? 'bg-[#7b2d00]/10 border-[#7b2d00] text-[#7b2d00] font-bold'
                              : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {filterOpt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Questions Grid Quick Navigator */}
                <div className="bg-white border border-[#c8a96e]/30 rounded-xl p-5 shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-['Playfair_Display',_serif] font-bold text-base text-[#7b2d00]">
                      Question Grid Index
                    </h3>
                    <span className="text-xs text-gray-400 font-mono">1-54</span>
                  </div>

                  {/* Grid map of questions */}
                  <div className="space-y-4">
                    {['A', 'B', 'C', 'D'].map((secId) => {
                      const secQuestions = currentQuestions.filter(q => q.section === secId);
                      return (
                        <div key={secId} className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold text-[#b8860b] tracking-wide">
                              Section {secId}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {secQuestions.filter(q => {
                                if (q.type === 'mcq' || q.type === 'tf') return answers[q.id] !== undefined;
                                return writtenAnswers[q.id] !== undefined && writtenAnswers[q.id].trim() !== '';
                              }).length} / {secQuestions.length}
                            </span>
                          </div>
                          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-6 gap-1.5">
                            {secQuestions.map((q, idx) => {
                              const isAnsd = q.type === 'mcq' || q.type === 'tf' 
                                ? answers[q.id] !== undefined 
                                : writtenAnswers[q.id] !== undefined && writtenAnswers[q.id].trim() !== '';
                              const isFlagged = flagged[q.id];
                              const isCorrect = submitted || isStudyMode
                                ? (q.type === 'mcq' || q.type === 'tf'
                                  ? answers[q.id] === q.correctAnswer
                                  : selfGrades[q.id] === 'correct')
                                : null;

                              let btnClass = "border border-gray-300 bg-white text-gray-700 hover:border-[#7b2d00] hover:bg-[#f5ede0]/40";
                              if (isAnsd) btnClass = "bg-[#7b2d00] text-white border-[#7b2d00]";
                              if (isFlagged) btnClass = "ring-2 ring-amber-500 ring-offset-1 " + (isAnsd ? "bg-[#7b2d00] text-white" : "border-amber-500 text-amber-600 bg-amber-50/50");
                              
                              // Grading state coloring (Only if submitted or study mode)
                              if (submitted || isStudyMode) {
                                if (isCorrect === true) {
                                  btnClass = "bg-green-600 border-green-600 text-white shadow-sm shadow-green-200";
                                } else if (isCorrect === false) {
                                  btnClass = "bg-rose-600 border-rose-600 text-white shadow-sm shadow-rose-200";
                                }
                              }

                              return (
                                <button
                                  key={q.id}
                                  type="button"
                                  onClick={() => scrollToQuestion(q.id)}
                                  className={`h-8 rounded-md text-xs font-semibold font-mono flex items-center justify-center transition-all ${btnClass}`}
                                  title={`${q.qNumText} (${q.marks} Marks)`}
                                >
                                  {idx + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-gray-500">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-white border border-gray-300 block" />
                      <span>Unanswered</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-[#7b2d00] block" />
                      <span>Answered</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded ring-2 ring-amber-500 ring-offset-1 border border-amber-500 block" />
                      <span>Flagged</span>
                    </div>
                    {(submitted || isStudyMode) && (
                      <>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded bg-green-600 block" />
                          <span>Correct</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded bg-rose-600 block" />
                          <span>Incorrect</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Statistical Fun Fact Box */}
                <div className="bg-[#fff8e6] border border-[#b8860b]/30 rounded-xl p-5 shadow-sm space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-extrabold text-[#b8860b] flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" />
                    {isP1 ? 'Campaign Tip' : 'The 5 Ps Tip'}
                  </h4>
                  <p className="text-xs text-amber-900/90 leading-relaxed">
                    {isP1 
                      ? 'Helpful and educational messaging attracts target consumers to your brand, converting browsers into leads. This is core Content Marketing.'
                      : 'CRM stands for Customer Relationship Management. It handles complaints, suggestions, and queries over phone or internet networks.'
                    }
                  </p>
                </div>
              </aside>

              {/* RIGHT SIDE: MAIN QUESTIONS AND SECTIONS LIST (COL-SPAN-8) */}
              <main className="lg:col-span-8 space-y-12">
                
                {/* Loop through sections */}
                {currentSections.map((sec) => {
                  // Get questions for this section that pass active filters
                  const secQuestions = filteredQuestions.filter(q => q.section === sec.id);
                  if (secQuestions.length === 0) return null; // Hide empty sections in filter

                  return (
                    <section key={sec.id} className="space-y-6">
                      
                      {/* Section Title Banner */}
                      <div className="border-b-2 border-[#c8a96e] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <h2 className="font-['Playfair_Display',_serif] text-2xl font-bold text-[#7b2d00] tracking-tight">
                          {sec.name}
                        </h2>
                        <span className="text-xs md:text-sm font-semibold text-[#b8860b] font-mono tracking-wider uppercase bg-[#f5ede0] px-3 py-1 rounded-full border border-[#c8a96e]/30">
                          {sec.marksInfo}
                        </span>
                      </div>

                      {/* Questions list inside this section */}
                      <div className="space-y-6">
                        {secQuestions.map((q, idx) => {
                          const isFlagged = !!flagged[q.id];
                          const isRevealed = !!revealedAnswers[q.id];
                          const userAnswerValue = answers[q.id];
                          const userWrittenText = writtenAnswers[q.id] || '';

                          // Determine visual feedback states
                          const showFeedback = submitted || isStudyMode;
                          const isCorrect = showFeedback
                            ? (q.type === 'mcq' || q.type === 'tf'
                              ? userAnswerValue === q.correctAnswer
                              : selfGrades[q.id] === 'correct')
                            : null;

                          return (
                            <div
                              key={q.id}
                              ref={(el) => { questionRefs.current[q.id] = el; }}
                              className={`bg-white border-l-4 rounded-r-xl shadow-sm p-6 space-y-4 transition-all duration-300 relative group ${
                                isCorrect === true && showFeedback
                                  ? 'border-green-600 bg-green-50/20'
                                  : isCorrect === false && showFeedback
                                  ? 'border-rose-600 bg-rose-50/20'
                                  : isFlagged
                                  ? 'border-amber-500'
                                  : 'border-[#c8a96e]/70 hover:border-[#7b2d00]'
                              }`}
                            >
                              
                              {/* Question Head Header Row */}
                              <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1">
                                  <span className="text-xs font-bold uppercase tracking-wider text-[#b8860b] font-mono">
                                    Question {idx + 1}
                                  </span>
                                  <span className="ml-2.5 bg-[#f5ede0] border border-[#c8a96e]/30 px-2 py-0.5 rounded text-[11px] text-[#7b2d00] font-bold font-mono">
                                    {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                                  </span>
                                </div>

                                {/* Flag & Help Controls */}
                                <div className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
                                  <button
                                    type="button"
                                    onClick={() => toggleFlag(q.id)}
                                    className={`p-1.5 rounded-lg transition-colors ${
                                      isFlagged 
                                        ? 'bg-amber-100 text-amber-600' 
                                        : 'hover:bg-gray-100 text-gray-400'
                                    }`}
                                    title={isFlagged ? "Unflag question" : "Flag for review"}
                                  >
                                    {isFlagged ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                                  </button>
                                </div>
                              </div>

                              {/* Question Content Body */}
                              <div className="text-base md:text-lg text-[#1a1209] leading-relaxed font-serif whitespace-pre-line">
                                {q.questionText}
                              </div>

                              {/* ── QUESTION TYPE RENDERERS ── */}

                              {/* MCQ (Multiple Choice) */}
                              {q.type === 'mcq' && q.options && (
                                <div className="grid grid-cols-1 gap-2.5 pt-2">
                                  {q.options.map((opt) => {
                                    const isSelected = userAnswerValue === opt.value;
                                    const isCorrectOpt = opt.value === q.correctAnswer;
                                    
                                    // Dynamic CSS class calculation for choice bubbles
                                    let choiceClass = "border-gray-200 bg-white hover:bg-[#f5ede0]/30 hover:border-[#c8a96e]";
                                    if (isSelected) {
                                      choiceClass = "border-[#7b2d00] bg-[#f5ede0]/40 text-[#7b2d00] font-medium";
                                    }

                                    if (showFeedback) {
                                      if (isCorrectOpt) {
                                        choiceClass = "border-green-600 bg-green-50 text-green-800 font-semibold";
                                      } else if (isSelected) {
                                        choiceClass = "border-rose-600 bg-rose-50 text-rose-800 line-through decoration-rose-300";
                                      }
                                    }

                                    return (
                                      <label
                                        key={opt.value}
                                        className={`flex items-start gap-3.5 p-3.5 border rounded-xl cursor-pointer transition-all text-sm md:text-base leading-relaxed ${choiceClass}`}
                                      >
                                        <input
                                          type="radio"
                                          name={`q_radio_${q.id}`}
                                          checked={isSelected}
                                          onChange={() => handleSelectMCQ(q.id, opt.value)}
                                          disabled={submitted && !isStudyMode}
                                          className="mt-1 h-4 w-4 text-[#7b2d00] border-gray-300 focus:ring-[#7b2d00]/40"
                                        />
                                        <span className="flex-1">{opt.text}</span>
                                        
                                        {/* Icon feedback indicators */}
                                        {showFeedback && isCorrectOpt && (
                                          <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                                        )}
                                        {showFeedback && isSelected && !isCorrectOpt && (
                                          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                        )}
                                      </label>
                                    );
                                  })}
                                </div>
                              )}

                              {/* True / False (Section B) */}
                              {q.type === 'tf' && (
                                <div className="flex flex-wrap gap-3 pt-2">
                                  {(['true', 'false'] as const).map((choice) => {
                                    const isSelected = userAnswerValue === choice;
                                    const isCorrectChoice = choice === q.correctAnswer;

                                    let choiceClass = "border-[#c8a96e] hover:bg-[#f5ede0]/40 text-[#7b2d00]";
                                    if (isSelected) {
                                      choiceClass = choice === 'true' 
                                        ? "bg-[#7b2d00] border-[#7b2d00] text-white shadow-sm"
                                        : "bg-gray-600 border-gray-600 text-white shadow-sm";
                                    }

                                    if (showFeedback) {
                                      if (isCorrectChoice) {
                                        choiceClass = "bg-green-600 border-green-600 text-white shadow-sm";
                                      } else if (isSelected) {
                                        choiceClass = "bg-rose-600 border-rose-600 text-white shadow-sm line-through";
                                      }
                                    }

                                    return (
                                      <button
                                        key={choice}
                                        type="button"
                                        onClick={() => handleSelectTF(q.id, choice)}
                                        disabled={submitted && !isStudyMode}
                                        className={`px-6 py-2 rounded-full border-2 text-sm font-semibold tracking-wide transition-all uppercase ${choiceClass}`}
                                      >
                                        {choice === 'true' ? 'True' : 'False'}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Written answers (Short answer / calculations) */}
                              {(q.type === 'short' || q.type === 'calculation') && (
                                <div className="space-y-3 pt-2">
                                  <div className="relative">
                                    <textarea
                                      value={userWrittenText}
                                      onChange={(e) => handleWrittenChange(q.id, e.target.value)}
                                      placeholder="Type your working process or final structured solution here..."
                                      rows={4}
                                      disabled={submitted && !isStudyMode}
                                      className="w-full p-4 border border-gray-300 rounded-xl text-sm md:text-base font-sans bg-[#fdf8f0]/40 focus:ring-1 focus:ring-[#7b2d00] focus:border-[#7b2d00] transition-colors"
                                    />
                                    {userWrittenText.trim().length > 0 && (
                                      <div className="absolute right-3 bottom-3 text-[10px] text-gray-400 font-mono">
                                        {userWrittenText.length} characters
                                      </div>
                                    )}
                                  </div>

                                  {/* Toggle Show Solution Controls */}
                                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                                    <button
                                      type="button"
                                      onClick={() => toggleRevealAnswer(q.id)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#7b2d00] text-[#7b2d00] hover:bg-[#7b2d00] hover:text-white transition-colors text-xs font-semibold"
                                    >
                                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                      {isRevealed ? 'Hide Answer Solution' : 'Show Answer Solution'}
                                    </button>

                                    {/* Self Grading options (Available post-exam submission or anytime in study mode) */}
                                    {showFeedback && isRevealed && (
                                      <div className="flex items-center gap-2 bg-[#f5ede0] p-1.5 rounded-lg border border-[#c8a96e]/30">
                                        <span className="text-xs font-semibold text-[#7b2d00] px-2">Self-Grade:</span>
                                        <button
                                          type="button"
                                          onClick={() => handleSelfGrade(q.id, 'correct')}
                                          className={`px-2.5 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1 ${
                                            selfGrades[q.id] === 'correct'
                                              ? 'bg-green-600 text-white shadow-sm'
                                              : 'text-green-700 hover:bg-green-100'
                                          }`}
                                        >
                                          <CheckCircle className="w-3.5 h-3.5" />
                                          Full Marks
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleSelfGrade(q.id, 'incorrect')}
                                          className={`px-2.5 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1 ${
                                            selfGrades[q.id] === 'incorrect'
                                              ? 'bg-rose-600 text-white shadow-sm'
                                              : 'text-rose-700 hover:bg-rose-100'
                                          }`}
                                        >
                                          <XCircle className="w-3.5 h-3.5" />
                                          No Marks
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* ── FEEDBACK PANEL (STUDY MODE OR POST-SUBMISSION REVEALS) ── */}
                              {((showFeedback && (q.type === 'mcq' || q.type === 'tf')) || isRevealed) && (
                                <div className="mt-4 bg-[#eaf5ea] border-l-4 border-green-600 rounded-r-lg p-4 text-sm md:text-base text-green-900 leading-relaxed font-sans space-y-2 animate-fade-in shadow-inner">
                                  <div className="flex items-center gap-2 font-bold text-green-800">
                                    <CheckCircle className="w-4 h-4 shrink-0" />
                                    <span>Official Guide &amp; Explanation:</span>
                                  </div>
                                  <div className="whitespace-pre-line pl-6">
                                    {q.type === 'mcq' || q.type === 'tf' 
                                      ? q.correctAnswerText 
                                      : q.sampleAnswer
                                    }
                                  </div>
                                </div>
                              )}

                            </div>
                          );
                        })}
                      </div>

                    </section>
                  );
                })}

              </main>

            </div>

          </div>

          {/* ── SUBMIT BAR / STICKY FOOTER ── */}
          <footer className="fixed bottom-0 left-0 right-0 bg-[#7b2d00] border-t-2 border-[#c8a96e] py-4 px-6 z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.15)] flex justify-between items-center max-w-full">
            <div className="max-w-6xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <span className="text-white/80 text-xs md:text-sm font-semibold tracking-wider font-mono">
                  MCQ/TF Completion: {answeredAutoCount}/{totalAutoGradable}
                </span>
                <span className="hidden md:inline text-white/40">|</span>
                <span className="text-amber-200 text-xs md:text-sm font-semibold font-mono">
                  Auto Score: {scoreDetails.combinedAuto}/50 Marks
                </span>
              </div>

              <div className="flex items-center gap-3">
                {submitted && (
                  <button
                    type="button"
                    onClick={() => setShowScoreModal(true)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Award className="w-3.5 h-3.5" />
                    Show Performance
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-8 py-2.5 bg-white text-[#7b2d00] font-extrabold rounded-full transition-transform hover:scale-[1.03] active:scale-[0.98] text-sm md:text-base tracking-wide shadow-md"
                >
                  {submitted ? "🔄 Recalculate & Review Marks" : "✅ Submit &amp; Get Score"}
                </button>
              </div>

            </div>
          </footer>
        </div>
      )}

      {/* ── MODAL 1: "GO FINISH UP THE QUIZ YOU IMBECILE" WARNING ── */}
      {showImbecileWarning && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border-2 border-[#7b2d00] rounded-2xl p-6 md:p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative transform scale-100 transition-all">
            
            {/* Cheeky warning decoration */}
            <div className="mx-auto w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
              <AlertCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-['Playfair_Display',_serif] text-2xl font-bold text-rose-700">
                Incomplete Exam Paper!
              </h3>
              <p className="text-[#1a1209] text-base md:text-lg font-bold italic leading-relaxed bg-amber-50 p-4 border border-amber-200 rounded-xl">
                "Go finish up the quiz you imbecile"
              </p>
              <p className="text-gray-500 text-xs leading-relaxed">
                You have only filled out <strong className="text-[#7b2d00]">{answeredAutoCount}</strong> of the <strong className="text-[#7b2d00]">{totalAutoGradable}</strong> auto-gradable MCQ &amp; True/False questions. Statistics demands complete sample sizes for non-biased conclusions!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowImbecileWarning(false)}
                className="w-full py-2.5 bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                Go Finish Up
              </button>
              <button
                type="button"
                onClick={forceSubmit}
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                Submit Anyway
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL 2: DETAILED GRADE SHEET & PERFORMANCE REPORT CARD ── */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto p-4 flex items-center justify-center">
          <div className="bg-[#fdf8f0] border-2 border-[#c8a96e] rounded-2xl max-w-3xl w-full p-6 md:p-8 space-y-8 shadow-2xl relative animate-scale-up my-8">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setShowScoreModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              title="Close modal"
            >
              <XCircle className="w-6 h-6" />
            </button>

            {/* Congratulations Banner */}
            <div className="text-center space-y-3 pb-4 border-b border-[#c8a96e]/30">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-sm">
                <Award className="w-6 h-6 animate-bounce" />
              </div>
              <h2 className="font-['Playfair_Display',_serif] text-3xl font-extrabold text-[#7b2d00]">
                Congratulations!
              </h2>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                You have successfully completed the full 54-question examination paper for {isP1 ? 'Marketing Foundations & Strategies (Paper 1)' : 'The 5 Ps, Tech, Benefits & Limits (Paper 2)'}. Here is your official report card.
              </p>
            </div>

            {/* Performance score widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-white border border-[#c8a96e]/20 p-5 rounded-xl text-center space-y-1 shadow-sm">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#b8860b]">MCQ Score</span>
                <div className="text-2xl font-black text-[#7b2d00] font-mono">
                  {scoreDetails.mcqScore} <span className="text-xs text-gray-400 font-normal">/ 30</span>
                </div>
                <div className="text-[11px] text-gray-500">Auto-graded (1 mark each)</div>
              </div>

              <div className="bg-white border border-[#c8a96e]/20 p-5 rounded-xl text-center space-y-1 shadow-sm">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#b8860b]">True/False Score</span>
                <div className="text-2xl font-black text-[#7b2d00] font-mono">
                  {scoreDetails.tfScore} <span className="text-xs text-gray-400 font-normal">/ 20</span>
                </div>
                <div className="text-[11px] text-gray-500">Auto-graded (2 marks each)</div>
              </div>

              <div className="bg-[#7b2d00]/5 border border-[#7b2d00]/30 p-5 rounded-xl text-center space-y-1 shadow-sm">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#7b2d00]">Cumulative Grade</span>
                <div className="text-3xl font-black text-[#7b2d00] font-mono">
                  {scoreDetails.combinedAuto} <span className="text-sm text-[#7b2d00]/60">/ 50</span>
                </div>
                <div className="text-xs font-bold text-[#b8860b]">
                  {Math.round((scoreDetails.combinedAuto / 50) * 100)}% Accuracy
                </div>
              </div>

            </div>

            {/* Self-graded notice */}
            <div className="bg-[#fff8e6] border border-[#b8860b]/30 p-4 rounded-xl text-xs md:text-sm text-amber-900 leading-relaxed space-y-1.5 shadow-inner">
              <div className="flex items-center gap-1.5 font-bold text-[#7b2d00]">
                <FileText className="w-4 h-4" />
                <span>Section C &amp; D Written Assessments (70 Marks)</span>
              </div>
              <p>
                To calculate your full score out of the grand 120-mark total, please scroll through the Short Answer and Calculations sections in the main list. Toggle "Show Answer Solution", read the standard answers, and select either <strong>"Full Marks"</strong> or <strong>"No Marks"</strong>.
              </p>
              {Object.keys(selfGrades).length > 0 && (
                <div className="pt-2 border-t border-[#b8860b]/10 flex justify-between font-mono text-xs font-semibold text-[#7b2d00]">
                  <span>Your Self-Graded score:</span>
                  <span>+{scoreDetails.selfGradedScore} Marks</span>
                </div>
              )}
            </div>

            {/* Performance analysis by Section */}
            <div className="space-y-3">
              <h3 className="font-['Playfair_Display',_serif] text-lg font-bold text-[#7b2d00]">
                Incorrect Auto-Graded Breakdown
              </h3>
              
              <div className="max-h-[220px] overflow-y-auto border border-gray-200 rounded-xl divide-y divide-gray-100 bg-white">
                {autoGradableQuestions.map((q, idx) => {
                  const userAnswer = answers[q.id];
                  const isCorrect = userAnswer === q.correctAnswer;
                  if (userAnswer === undefined || isCorrect) return null; // Only show unanswered or incorrect

                  return (
                    <div key={q.id} className="p-3.5 text-xs flex flex-col gap-1.5 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[#7b2d00] font-mono font-serif">Question {idx + 1} ({q.marks} Marks)</span>
                        <span className="bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded font-mono font-bold uppercase">
                          Incorrect
                        </span>
                      </div>
                      <p className="font-serif text-[#1a1209] text-sm leading-relaxed">{q.questionText}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                        <div className="bg-rose-50/50 p-2 border border-rose-100 rounded text-rose-800">
                          <strong className="text-rose-950">Your Answer:</strong> {userAnswer ? userAnswer.toUpperCase() : 'Not Answered'}
                        </div>
                        <div className="bg-green-50/50 p-2 border border-green-100 rounded text-green-800">
                          <strong className="text-green-950">Correct Answer:</strong> {q.correctAnswer?.toUpperCase()}
                        </div>
                      </div>
                      <div className="text-gray-500 bg-gray-50 p-2 rounded border border-gray-100 italic leading-relaxed">
                        Explanation: {q.correctAnswerText}
                      </div>
                    </div>
                  );
                })}

                {/* If zero incorrect auto-graded answers */}
                {autoGradableQuestions.every(q => answers[q.id] === q.correctAnswer) && (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    ✨ Flawless performance! You scored 50/50 on all Multiple Choice and True/False questions!
                  </div>
                )}
              </div>
            </div>

            {/* Footer controls inside modal */}
            <div className="pt-4 border-t border-[#c8a96e]/30 flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowScoreModal(false)}
                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Close Report
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowScoreModal(false);
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
                className="px-6 py-2 bg-[#7b2d00] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-transform hover:scale-[1.02] shadow-sm"
              >
                Go to Self-Grading
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
