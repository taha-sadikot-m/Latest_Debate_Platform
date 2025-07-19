
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Users, Settings, Calendar, BookOpen, Zap, Crown, Globe, Newspaper, Eye, History, Sparkles, Target, Mic, Brain, Award } from 'lucide-react';

interface MainMenuCardProps {
  onStartDebate: () => void;
  onDebateLive: () => void;
  onJoinMUN: () => void;
  onCreateDebateRoom: () => void;
  onViewEvents: () => void;
  onResources: () => void;
  onPublicSpeaking: () => void;
  onDebatesHub: () => void;
  onHumanDebate: () => void;
  onDebateHistory: () => void;
  onInstantDebate: () => void;
  onAICoach: () => void;
}

const MainMenuCard = ({ 
  onStartDebate, 
  onDebateLive,
  onJoinMUN,
  onCreateDebateRoom, 
  onViewEvents, 
  onResources,
  onPublicSpeaking,
  onDebatesHub,
  onHumanDebate,
  onDebateHistory,
  onInstantDebate,
  onAICoach
}: MainMenuCardProps) => {
  const menuItems = [
    {
      icon: Zap,
      title: '⚡ Instant Debate',
      description: 'Quick AI debates with Bharat AI and voice synthesis',
      onClick: onInstantDebate,
      borderColor: 'border-yellow-200',
      bgGradient: 'from-yellow-50 via-orange-50 to-white',
      iconBg: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      featured: true,
      glow: 'shadow-yellow-500/20',
      hoverGlow: 'hover:shadow-yellow-500/30'
    },
    {
      icon: Brain,
      title: '🧠 AI Coach',
      description: 'Get personalized coaching on speech, grammar, and content analysis',
      onClick: onAICoach,
      borderColor: 'border-emerald-200',
      bgGradient: 'from-emerald-50 via-teal-50 to-white',
      iconBg: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      featured: true,
      glow: 'shadow-emerald-500/20',
      hoverGlow: 'hover:shadow-emerald-500/30'
    },
    {
      icon: Bot,
      title: '🤖 Debate with Gabbar',
      description: 'Challenge our fierce Indian AI opponent - Gabbar',
      onClick: onStartDebate,
      borderColor: 'border-gray-200',
      bgGradient: 'from-gray-50 via-slate-50 to-white',
      iconBg: 'bg-gradient-to-r from-gray-700 to-gray-900',
      featured: false,
      glow: 'shadow-gray-500/20',
      hoverGlow: 'hover:shadow-gray-500/30'
    },
    {
      icon: Zap,
      title: '⚡ Debate Live',
      description: 'Live debates with real people in any language',
      onClick: onDebateLive,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 via-blue-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-blue-500',
      featured: false,
      glow: 'shadow-indigo-500/20',
      hoverGlow: 'hover:shadow-indigo-500/30'
    },
    {
      icon: Globe,
      title: '🌍 MUN Mode',
      description: 'Model United Nations with Gavel Bro AI moderator',
      onClick: onJoinMUN,
      borderColor: 'border-purple-200',
      bgGradient: 'from-purple-50 via-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-600 to-purple-600',
      featured: false,
      glow: 'shadow-purple-500/20',
      hoverGlow: 'hover:shadow-purple-500/30'
    },
    {
      icon: Eye,
      title: '👥 Human vs Human',
      description: 'Debate with real people in live rooms with observer mode',
      onClick: onHumanDebate,
      borderColor: 'border-green-200',
      bgGradient: 'from-green-50 via-emerald-50 to-white',
      iconBg: 'bg-gradient-to-r from-green-500 to-emerald-500',
      featured: false,
      glow: 'shadow-green-500/20',
      hoverGlow: 'hover:shadow-green-500/30'
    },
    {
      icon: Users,
      title: '🎭 Public Speaking',
      description: 'Group discussions, JAM, Best Manager & more activities',
      onClick: onPublicSpeaking,
      borderColor: 'border-pink-200',
      bgGradient: 'from-pink-50 via-purple-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-400 to-purple-400',
      featured: false,
      glow: 'shadow-pink-500/20',
      hoverGlow: 'hover:shadow-pink-500/30'
    },
    {
      icon: Calendar,
      title: '🎪 Events',
      description: 'Recent debates, competitions, and tournaments',
      onClick: onViewEvents,
      borderColor: 'border-cyan-200',
      bgGradient: 'from-cyan-50 via-blue-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-cyan-500',
      featured: false,
      glow: 'shadow-cyan-500/20',
      hoverGlow: 'hover:shadow-cyan-500/30'
    },
    {
      icon: Newspaper,
      title: '📰 Debates & MUNs Hub',
      description: 'Articles, videos, and resources for debate mastery',
      onClick: onDebatesHub,
      borderColor: 'border-blue-200',
      bgGradient: 'from-blue-50 via-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-blue-500',
      featured: false,
      glow: 'shadow-blue-500/20',
      hoverGlow: 'hover:shadow-blue-500/30'
    },
    {
      icon: Settings,
      title: '🏛️ Create Debate Room',
      description: 'Set up custom topics and debate formats',
      onClick: onCreateDebateRoom,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 via-blue-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-400 to-blue-400',
      featured: false,
      glow: 'shadow-indigo-500/20',
      hoverGlow: 'hover:shadow-indigo-500/30'
    },
    {
      icon: BookOpen,
      title: '📚 Resources',
      description: 'Rules, techniques, blogs, videos & speech feedback',
      onClick: onResources,
      borderColor: 'border-violet-200',
      bgGradient: 'from-violet-50 via-purple-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-600 to-purple-600',
      featured: false,
      glow: 'shadow-violet-500/20',
      hoverGlow: 'hover:shadow-violet-500/30'
    },
    {
      icon: History,
      title: '📜 Debate History',
      description: 'View and replay your past debates and conversations',
      onClick: onDebateHistory,
      borderColor: 'border-purple-200',
      bgGradient: 'from-purple-50 via-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      featured: false,
      glow: 'shadow-purple-500/20',
      hoverGlow: 'hover:shadow-purple-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {menuItems.map((item, index) => (
        <Card 
          key={index}
          className={`
            group relative overflow-hidden border-2 ${item.borderColor} 
            bg-gradient-to-br ${item.bgGradient} 
            hover:shadow-2xl transition-all duration-500 cursor-pointer 
            hover:border-opacity-60 hover:scale-105 hover:-translate-y-2
            ${item.featured ? 'ring-2 ring-yellow-300 ring-opacity-50 animate-pulse' : ''}
            ${item.glow} ${item.hoverGlow}
            backdrop-blur-sm
          `} 
          onClick={item.onClick}
        >
          {/* Background Glow Effect */}
          <div className={`absolute inset-0 bg-gradient-to-br ${item.iconBg} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
          
          {/* Animated Border */}
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"></div>
          
          <CardHeader className="text-center relative z-10">
            <div className="relative mx-auto mb-6">
              {/* Icon Background Glow */}
              <div className={`absolute inset-0 ${item.iconBg} rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500`}></div>
              
              {/* Icon Container */}
              <div className={`relative ${item.iconBg} p-4 rounded-full w-16 h-16 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 transform group-hover:scale-110`}>
                <item.icon className="h-8 w-8 text-white" />
              </div>
              
              {/* Featured Badge */}
              {item.featured && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg animate-bounce">
                  <Sparkles className="h-3 w-3" />
                </div>
              )}
            </div>
            
            <CardTitle className="text-xl text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
              {item.title}
            </CardTitle>
            
            <CardDescription className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
              {item.description}
            </CardDescription>
          </CardHeader>
          
          {/* Hover Indicator */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </Card>
      ))}
    </div>
  );
};

export default MainMenuCard;
