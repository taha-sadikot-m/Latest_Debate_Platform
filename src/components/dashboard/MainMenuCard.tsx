
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Users, Settings, Calendar, BookOpen, Zap, Crown, Globe, Newspaper, Eye, History } from 'lucide-react';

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
  onInstantDebate
}: MainMenuCardProps) => {
  const menuItems = [
    {
      icon: Zap,
      title: '⚡ Instant Debate',
      description: 'Quick AI debates with Bharat AI and voice synthesis',
      onClick: onInstantDebate,
      borderColor: 'border-yellow-200',
      bgGradient: 'from-yellow-50 to-white',
      iconBg: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      featured: true
    },
    {
      icon: Bot,
      title: '🤖 Debate with Gabbar',
      description: 'Challenge our fierce Indian AI opponent - Gabbar',
      onClick: onStartDebate,
      borderColor: 'border-gray-200',
      bgGradient: 'from-gray-50 to-white',
      iconBg: 'bg-gradient-to-r from-gray-700 to-gray-900'
    },
    {
      icon: Zap,
      title: '⚡ Debate Live',
      description: 'Live debates with real people in any language',
      onClick: onDebateLive,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-blue-500'
    },
    {
      icon: Globe,
      title: '🌍 MUN Mode',
      description: 'Model United Nations with Gavel Bro AI moderator',
      onClick: onJoinMUN,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-600 to-purple-600'
    },
    {
      icon: Eye,
      title: '👥 Human vs Human',
      description: 'Debate with real people in live rooms with observer mode',
      onClick: onHumanDebate,
      borderColor: 'border-green-200',
      bgGradient: 'from-green-50 to-white',
      iconBg: 'bg-gradient-to-r from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: '🎭 Public Speaking',
      description: 'Group discussions, JAM, Best Manager & more activities',
      onClick: onPublicSpeaking,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-400 to-purple-400'
    },
    {
      icon: Calendar,
      title: '🎪 Events',
      description: 'Recent debates, competitions, and tournaments',
      onClick: onViewEvents,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-cyan-500'
    },
    {
      icon: Newspaper,
      title: '📰 Debates & MUNs Hub',
      description: 'Articles, videos, and resources for debate mastery',
      onClick: onDebatesHub,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-500 to-blue-500'
    },
    {
      icon: Settings,
      title: '🏛️ Create Debate Room',
      description: 'Set up custom topics and debate formats',
      onClick: onCreateDebateRoom,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-400 to-blue-400'
    },
    {
      icon: BookOpen,
      title: '📚 Resources',
      description: 'Rules, techniques, blogs, videos & speech feedback',
      onClick: onResources,
      borderColor: 'border-indigo-200',
      bgGradient: 'from-indigo-50 to-white',
      iconBg: 'bg-gradient-to-r from-indigo-600 to-purple-600'
    },
    {
      icon: History,
      title: '📜 Debate History',
      description: 'View and replay your past debates and conversations',
      onClick: onDebateHistory,
      borderColor: 'border-purple-200',
      bgGradient: 'from-purple-50 to-white',
      iconBg: 'bg-gradient-to-r from-purple-500 to-indigo-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {menuItems.map((item, index) => (
        <Card 
          key={index}
          className={`card-shadow-lg border-2 ${item.borderColor} bg-gradient-to-br ${item.bgGradient} hover:shadow-xl transition-all cursor-pointer hover:border-indigo-300 ${
            item.featured ? 'ring-2 ring-yellow-300 ring-opacity-50' : ''
          }`} 
          onClick={item.onClick}
        >
          <CardHeader className="text-center">
            <div className={`mx-auto ${item.iconBg} p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 shadow-lg`}>
              <item.icon className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
            <CardDescription className="text-gray-600">
              {item.description}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
};

export default MainMenuCard;
