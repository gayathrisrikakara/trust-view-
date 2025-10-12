// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Check } from 'lucide-react';
// import { languages } from '@/data/mockData';
// import { useApp } from '@/context/AppContext';
// import { useToast } from '@/hooks/use-toast';

// export const LanguageSelection = () => {
//   const navigate = useNavigate();
//   const { state, dispatch } = useApp();
//   const { toast } = useToast();

//   const handleLanguageSelect = (languageCode, languageName) => {
//     dispatch({ type: 'SET_LANGUAGE', payload: languageCode });
    
//     toast({
//       title: "Language Selected",
//       description: `Selected ${languageName} as your preferred language`,
//     });
    
//     navigate('/');
//   };

//   const currentLanguage = state.currentUser?.selectedLanguage || 'en';

//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       {/* Background Effects */}
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-gold/5 pointer-events-none" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_hsl(45_93%_58%_/_0.1)_0%,_transparent_50%)] pointer-events-none" />

//       <div className="container mx-auto px-4 py-12 relative">
//         {/* Header */}
//         <div className="text-center mb-12 animate-fade-in">
//           <h1 className="text-4xl font-bold text-foreground mb-4">
//             Choose Your Language
//           </h1>
//           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//             Select your preferred language to personalize your TrustView experience
//           </p>
//         </div>

//         {/* Language Grid */}
//         <div className="max-w-4xl mx-auto">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//             {languages.map((language, index) => (
//               <Card 
//                 key={language.code}
//                 className={`
//                   relative overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-elevated
//                   ${currentLanguage === language.code ? 'ring-2 ring-primary shadow-glow bg-primary/5' : 'bg-gradient-card hover:bg-surface-elevated'}
//                 `}
//                 style={{
//                   animationDelay: `${index * 100}ms`,
//                 }}
//                 onClick={() => handleLanguageSelect(language.code, language.name)}
//               >
//                 <CardContent className="p-6 text-center">
//                   <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
//                     {language.flag}
//                   </div>
//                   <h3 className="font-semibold text-foreground mb-1">
//                     {language.name}
//                   </h3>
//                   <p className="text-sm text-muted-foreground">
//                     {language.code.toUpperCase()}
//                   </p>
                  
//                   {currentLanguage === language.code && (
//                     <div className="absolute top-2 right-2">
//                       <div className="bg-primary rounded-full p-1">
//                         <Check className="w-4 h-4 text-primary-foreground" />
//                       </div>
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-center gap-4">
//             <Button
//               variant="outline"
//               onClick={() => navigate('/login')}
//               className="min-w-32"
//             >
//               Back
//             </Button>
//             <Button
//               variant="hero"
//               onClick={() => navigate('/')}
//               className="min-w-32"
//             >
//               Continue to Movies
//             </Button>
//           </div>
//         </div>

//         {/* Info Section */}
//         <div className="text-center mt-16 animate-slide-up">
//           <div className="max-w-md mx-auto bg-gradient-card rounded-lg p-6 border border-border/40">
//             <h3 className="font-semibold text-foreground mb-2">
//               Language Settings
//             </h3>
//             <p className="text-sm text-muted-foreground">
//               You can change your language preference anytime from your profile settings
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
import React from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { languages } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import styles from "./LanguageSelection.module.css";

export const LanguageSelection = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { toast } = useToast();

  const handleLanguageSelect = (languageCode, languageName) => {
    dispatch({ type: "SET_LANGUAGE", payload: languageCode });

    toast({
      title: "Language Selected",
      description: `Selected ${languageName} as your preferred language`,
    });

    navigate("/");
  };

  const currentLanguage = state.currentUser?.selectedLanguage || "en";

  return (
    <div className={styles.container}>
      {/* Background gradient layers */}
      <div className={styles.backgroundGlow}></div>
      <div className={styles.goldGlow}></div>

      <div className={styles.wrapper}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Choose Your Language</h1>
          <p className={styles.subtitle}>
            Select your preferred language to personalize your TrustView experience
          </p>
        </div>

        {/* Language grid */}
        <div className={styles.languageGrid}>
          {languages.map((language, index) => (
            <Card
              key={language.code}
              className={`${styles.languageCard} ${
                currentLanguage === language.code ? styles.activeCard : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() =>
                handleLanguageSelect(language.code, language.name)
              }
            >
              <CardContent className={styles.languageCardContent}>
                <div className={styles.flag}>{language.flag}</div>
                <h3 className={styles.languageName}>{language.name}</h3>
                <p className={styles.languageCode}>
                  {language.code.toUpperCase()}
                </p>

                {currentLanguage === language.code && (
                  <div className={styles.checkIcon}>
                    <div className={styles.checkCircle}>
                      <Check className={styles.check} />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Buttons */}
        <div className={styles.buttonRow}>
          <Button
            variant="outline"
            onClick={() => navigate("/login")}
            className={styles.backButton}
          >
            Back
          </Button>
          <Button
            variant="hero"
            onClick={() => navigate("/")}
            className={styles.continueButton}
          >
            Continue to Movies
          </Button>
        </div>

        {/* Info box */}
        <div className={styles.infoBox}>
          <h3 className={styles.infoTitle}>Language Settings</h3>
          <p className={styles.infoText}>
            You can change your language preference anytime from your profile
            settings.
          </p>
        </div>
      </div>
    </div>
  );
};
