
import React, { useState, useCallback, useMemo } from 'react';
import { VOCABULARY, STEPS } from './constants';
import ProgressBar from './components/ProgressBar';
import Quiz from './components/Quiz';
import VocabularyTerm from './components/VocabularyTerm';
import { playFrenchWord } from './services/audioService';

const Flashcard: React.FC<{ item: typeof VOCABULARY[0] }> = ({ item }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleAudio = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;
    setIsPlaying(true);
    await playFrenchWord(item.french);
    setIsPlaying(false);
  };

  return (
    <div 
      className="perspective-1000 w-full h-56 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front: French Word + Audio */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-md border border-slate-100 flex flex-col items-center justify-center p-6 group-hover:shadow-lg transition-shadow">
          <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">FRANÇAIS</div>
          <span className="text-2xl font-black text-slate-800 text-center mb-6">{item.french}</span>
          <button 
            onClick={handleAudio}
            className={`p-4 rounded-full transition-all ${isPlaying ? 'bg-blue-100 text-blue-400' : 'bg-blue-50 text-blue-600 hover:bg-blue-100 hover:scale-110 active:scale-95'}`}
            title="Écouter la prononciation"
          >
            <svg className={`w-8 h-8 ${isPlaying ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>
          <div className="absolute bottom-4 flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>Cliquer pour retourner</span>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>
          </div>
        </div>
        
        {/* Back: Dutch Translation + French Definition */}
        <div className="absolute inset-0 backface-hidden bg-slate-900 rounded-2xl shadow-md flex flex-col items-center justify-center p-6 rotate-y-180 text-white border border-slate-700">
          <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">NÉERLANDAIS</div>
          <div className="text-xl font-black mb-4">{item.dutch}</div>
          
          <div className="w-12 h-0.5 bg-slate-700 mb-4" />
          
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">DÉFINITION</div>
          <p className="text-sm text-slate-300 text-center italic leading-relaxed px-2">{item.definition}</p>
          
          <div className="absolute bottom-4 flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <span>Cliquer pour revenir</span>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showFinishEffect, setShowFinishEffect] = useState(false);

  const step = STEPS[currentStep];

  const handleStepComplete = useCallback(() => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps(prev => [...prev, currentStep]);
    }
    if (currentStep < STEPS.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 500);
    }
  }, [currentStep, completedSteps]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);

  const handleNext = useCallback(() => {
    if (currentStep < STEPS.length - 1 && completedSteps.includes(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep, completedSteps]);

  const handleFinish = () => {
    setShowFinishEffect(true);
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps(prev => [...prev, currentStep]);
    }
  };

  const sortedVocab = useMemo(() => 
    [...VOCABULARY].sort((a, b) => b.french.length - a.french.length)
  , []);

  const renderTextWithVocab = (text: string) => {
    let parts: (string | React.ReactNode)[] = [text];

    sortedVocab.forEach((vocabItem) => {
      const newParts: (string | React.ReactNode)[] = [];
      parts.forEach((part) => {
        if (typeof part !== 'string') {
          newParts.push(part);
          return;
        }

        const regex = new RegExp(`(\\b${vocabItem.french}\\b|${vocabItem.french})`, 'gi');
        const split = part.split(regex);
        
        split.forEach((s, idx) => {
          if (s.toLowerCase() === vocabItem.french.toLowerCase()) {
            newParts.push(
              <VocabularyTerm key={`${vocabItem.french}-${idx}`} item={vocabItem}>
                {s}
              </VocabularyTerm>
            );
          } else if (s !== '') {
            newParts.push(s);
          }
        });
      });
      parts = newParts;
    });

    return parts;
  };

  // Filter and modify vocabulary items specifically for Flashcard display in Step 1
  const flashcardItems = useMemo(() => {
    const exclude = ['une saison', 'vulnérables', 'atteintes', 'réfugiés', 'sans-abri', 'un ingrédient'];
    return VOCABULARY
      .filter(item => !exclude.includes(item.french))
      .map(item => {
        if (item.french === 'agrumes') return { ...item, french: 'les agrumes' };
        if (item.french === 'betteraves') return { ...item, french: 'les betteraves' };
        return item;
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <ProgressBar 
        steps={STEPS} 
        currentStepIndex={currentStep} 
        completedSteps={completedSteps} 
        onStepClick={(idx) => {
          setCurrentStep(idx);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrev={handlePrev}
        onNext={handleNext}
        canPrev={currentStep > 0}
        canNext={currentStep < STEPS.length - 1 && completedSteps.includes(currentStep)}
      />

      <main className="max-w-4xl mx-auto px-4 pt-10">
        <header className="mb-12 text-center animate-fadeIn">
          <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Parcours d'apprentissage interactif
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-3 tracking-tight">Seppe Nobels</h1>
          <p className="text-lg text-slate-600 font-medium max-w-lg mx-auto leading-relaxed">
            Découvrez comment ce grand chef cuisinier rend le monde un peu plus beau grâce à sa cuisine.
          </p>
        </header>

        <div className="space-y-10">
          {step.type === 'vocab' && (
            <div className="animate-fadeIn">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 px-8 py-8 text-white rounded-3xl mb-8 shadow-xl">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                  <h2 className="text-3xl font-black">Étape 1 : Vocabulaire</h2>
                </div>
                <p className="text-blue-100 text-sm font-medium opacity-90 max-w-md leading-relaxed">
                  Apprenez ces mots clés à l'aide des flashcards. Écoutez la prononciation et lisez les définitions.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {flashcardItems.map((item, idx) => (
                  <Flashcard key={idx} item={item} />
                ))}
              </div>
              
              <div className="p-2 bg-slate-100 rounded-3xl">
                <button 
                  onClick={handleStepComplete}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                >
                  J'ai appris tous les mots ! Commencer l'article
                </button>
              </div>
            </div>
          )}

          {step.type === 'reading' && (
            <div className="animate-fadeIn">
              <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 mb-10 leading-relaxed text-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full opacity-50 -mr-16 -mt-16 pointer-events-none" />
                
                <h2 className="text-3xl font-black text-slate-900 mb-8 pb-4 border-b-4 border-blue-50 inline-block">
                  {step.title}
                </h2>
                
                <div className="space-y-6 text-slate-700 font-medium">
                   {step.content && renderTextWithVocab(step.content)}
                </div>
                
                <div className="mt-10 pt-6 border-t border-slate-100 flex items-center gap-3 text-slate-400 text-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>Conseil : Survolez les mots colorés pour obtenir la traduction.</span>
                </div>
              </div>
              
              {step.questions && (
                <Quiz key={step.id} questions={step.questions} onComplete={handleStepComplete} />
              )}
            </div>
          )}

          {step.type === 'video' && (
            <div className="animate-fadeIn space-y-8">
              <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 text-center">
                <h2 className="text-3xl font-black text-slate-900 mb-4">{step.title}</h2>
                <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto leading-relaxed">
                  Préférez-vous regarder une vidéo ou écouter un podcast ? C'est votre choix ! Choisissez le format que vous préférez.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  {/* Video Option */}
                  <div className="bg-slate-50 rounded-3xl p-8 flex flex-col items-center justify-between border-2 border-slate-100 hover:border-blue-300 transition-all group">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" /></svg>
                    </div>
                    <h3 className="text-xl font-black mb-2 text-slate-800">Vidéo</h3>
                    <p className="text-sm text-slate-500 mb-8 px-4">Regardez un reportage visuel sur l'essentiel de l'article.</p>
                    <a 
                      href={step.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      Regarder la vidéo
                    </a>
                  </div>

                  {/* Podcast Option */}
                  <div className="bg-slate-50 rounded-3xl p-8 flex flex-col items-center justify-between border-2 border-slate-100 hover:border-emerald-300 transition-all group">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0 5 5 0 01-10 0 1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" /></svg>
                    </div>
                    <h3 className="text-xl font-black mb-2 text-slate-800">Podcast</h3>
                    <p className="text-sm text-slate-500 mb-8 px-4">Écoutez une conversation passionnante sur Seppe Nobels.</p>
                    <a 
                      href={step.audioUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black hover:bg-emerald-700 shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      Ecouter le podcast
                    </a>
                    <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase">Lien audio direct</p>
                  </div>
                </div>

                <div className="p-1 bg-slate-100 rounded-3xl">
                   <button 
                    onClick={handleStepComplete}
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-xl active:scale-95"
                  >
                    J'ai fini d'écouter/regarder
                  </button>
                </div>
              </div>
            </div>
          )}

          {step.type === 'final' && (
            <div className="animate-fadeIn space-y-10">
              <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100">
                <h2 className="text-4xl font-black text-slate-900 mb-8">L'histoire complète</h2>
                <div 
                  className="prose prose-lg prose-slate max-w-none text-slate-700 leading-relaxed space-y-6"
                  dangerouslySetInnerHTML={{ __html: step.content || '' }}
                />
                <div className="mt-12 p-8 bg-blue-50 border-l-8 border-blue-500 rounded-2xl">
                  <h4 className="text-xl font-black text-blue-900 mb-2">Bravo !</h4>
                  <p className="text-blue-800 leading-relaxed">
                    Vous avez terminé tout le parcours d'apprentissage. Comprenez-vous tout maintenant ? 
                    Si vous avez encore des questions sur certains mots ou phrases, notez-les et posez-les à votre professeur en classe ou utilisez le Padlet ci-dessous.
                  </p>
                </div>
              </div>

              {/* Padlet Section */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                <div className="p-6 bg-slate-800 text-white">
                  <h3 className="text-2xl font-black flex items-center gap-3">
                    <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                    Mes Questions
                  </h3>
                  <p className="text-slate-300 text-sm mt-1">Posez vos questions sur le Padlet pour la leçon suivante.</p>
                </div>
                <div className="padlet-embed" style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: '2px', boxSizing: 'border-box', overflow: 'hidden', position: 'relative', width: '100%', background: '#F4F4F4' }}>
                  <p style={{ padding: 0, margin: 0 }}>
                    <iframe 
                      src="https://padlet.com/embed/8dxadpew2dbuz4vr" 
                      frameBorder="0" 
                      allow="camera;microphone;geolocation;display-capture;clipboard-write" 
                      style={{ width: '100%', height: '608px', display: 'block', padding: 0, margin: 0 }}
                    ></iframe>
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'end', margin: 0, padding: '8px 8px 8px 0' }}>
                    <a href="https://padlet.com?ref=embed" style={{ display: 'flex', alignItems: 'center', gap: '5px', flexGrow: 0, margin: 0, border: 'none', padding: 0, textDecoration: 'none' }} target="_blank" rel="noreferrer">
                      <span aria-hidden style={{ color: '#9E9E9E', fontSize: '10px', fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,Cantarell,sans-serif", lineHeight: 1 }}>Made with</span>
                      <img src="https://padlet.net/emails/padlet_email_logo_2026_text-dark-200.png" height="12" style={{ padding: 0, margin: 0, background: '0 0', border: 'none', boxShadow: 'none', display: 'block' }} alt="Made with Padlet" />
                    </a>
                  </div>
                </div>
              </div>

              {!showFinishEffect ? (
                <button 
                  onClick={handleFinish}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-8 rounded-3xl font-black text-3xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-2xl hover:scale-[1.03] transform group flex items-center justify-center gap-4"
                >
                  <span>TERMINÉ !</span>
                  <span className="group-hover:rotate-12 transition-transform">🍰</span>
                </button>
              ) : (
                <div className="text-center p-16 bg-white rounded-[3rem] shadow-2xl border-8 border-yellow-400 animate-bounce-slow relative overflow-hidden">
                  <div className="absolute inset-0 bg-yellow-50/30 opacity-50" />
                  <span className="text-9xl mb-8 block drop-shadow-lg">🎂✨</span>
                  <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">FÉLICITATIONS !</h2>
                  <p className="text-2xl text-slate-600 font-medium">Vous êtes maintenant un expert du travail de Seppe Nobels.</p>
                  <div className="mt-10 flex justify-center gap-4">
                    <span className="text-6xl animate-pulse">🎆</span>
                    <span className="text-6xl animate-pulse delay-150">🎆</span>
                    <span className="text-6xl animate-pulse delay-300">🎆</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { from { opacity: 0; transform: translate(-50%, 15px) scale(0.9); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .animate-fadeIn { animation: fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-popIn { animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default App;
