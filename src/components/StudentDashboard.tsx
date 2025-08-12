import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coins, Trophy, TrendingUp, Users, Star, Award, Target, Zap, Brain, Globe, Mic, BookOpen, Bot, Eye, Settings, History, Calendar, Newspaper, Sparkles, ChevronRight } from 'lucide-react';
import MainMenuCard from '@/components/dashboard/MainMenuCard';
import QuickStatsCard from '@/components/dashboard/QuickStatsCard';
import RecentDebatesCard from '@/components/dashboard/RecentDebatesCard';
import FreudAnalysisCard from '@/components/dashboard/FreudAnalysisCard';

interface StudentDashboardProps {
  userTokens: number;
  onStartDebate: () => void;
  onDebateLive: () => void;
  onJoinMUN: () => void;
  onCreateDebateRoom: () => void;
  onViewEvents: () => void;
  onResources: () => void;
  onViewTokens: () => void;
  onPublicSpeaking: () => void;
  onDebatesHub: () => void;
  onHumanDebate: () => void;
  onDebateHistory: () => void;
  onInstantDebate: () => void;
  onAICoach: () => void;
  requireAuth?: (callback: () => void) => void;
  isAuthenticated?: boolean;
}

const StudentDashboard = ({ 
  userTokens, 
  onStartDebate, 
  onDebateLive,
  onJoinMUN, 
  onCreateDebateRoom, 
  onViewEvents, 
  onResources, 
  onViewTokens,
  onPublicSpeaking,
  onDebatesHub,
  onHumanDebate,
  onDebateHistory,
  onInstantDebate,
  onAICoach,
  requireAuth,
  isAuthenticated
}: StudentDashboardProps) => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2760%22%20height%3D%2760%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2730%22%20cy%3D%2730%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="text-center space-y-4">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20">
                  <Brain className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {isAuthenticated ? 'Welcome back to' : 'Welcome to'}{' '}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                MyDebate.AI
              </span>
            </h1>
            
            <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
              {isAuthenticated 
                ? "Master the art of debate with AI-powered coaching and live competitions."
                : "Get started with AI-powered debate coaching and join live competitions. Sign in to track your progress and earn tokens."
              }
            </p>
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
          
          {/* Main Content Area */}
          <div className="space-y-8">
            {/* Quick Stats Overview - Only show for authenticated users */}
            {isAuthenticated && (
              <div className="space-y-4">
                <div className="text-center lg:text-left">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Performance</h2>
                  <p className="text-gray-600">Track your debate journey and achievements</p>
                </div>
                <QuickStatsCard 
                  userTokens={userTokens} 
                  onViewTokens={onViewTokens}
                  isAuthenticated={isAuthenticated}
                />
              </div>
            )}

            {/* Featured Quick Actions */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Start</h2>
                <p className="text-gray-600">Jump right into your debate journey</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Instant Debate - Featured */}
                <Card 
                  className="group relative overflow-hidden border-2 border-yellow-300 bg-gradient-to-br from-yellow-50 via-orange-50 to-white hover:shadow-2xl transition-all duration-500 cursor-pointer hover:border-opacity-60 hover:scale-105 hover:-translate-y-2 ring-2 ring-yellow-300 ring-opacity-50 animate-pulse shadow-yellow-500/20 hover:shadow-yellow-500/30 backdrop-blur-sm"
                  onClick={() => requireAuth ? requireAuth(onInstantDebate) : onInstantDebate()}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-orange-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"></div>
                  
                  <CardHeader className="text-center relative z-10 pb-4">
                    <div className="relative mx-auto mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                      <div className="relative bg-gradient-to-r from-yellow-500 to-orange-500 p-3 rounded-full w-14 h-14 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 transform group-hover:scale-110">
                        <Zap className="h-7 w-7 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg animate-bounce">
                        <Sparkles className="h-3 w-3" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                      ⚡ Instant Debate
                    </CardTitle>
                    <CardDescription className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                      Quick AI debates with ArguAI and voice synthesis
                    </CardDescription>
                  </CardHeader>
                </Card>

                {/* AI Coach - Featured */}
                <Card 
                  className="group relative overflow-hidden border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-teal-50 to-white hover:shadow-2xl transition-all duration-500 cursor-pointer hover:border-opacity-60 hover:scale-105 hover:-translate-y-2 ring-2 ring-emerald-300 ring-opacity-50 animate-pulse shadow-emerald-500/20 hover:shadow-emerald-500/30 backdrop-blur-sm"
                  onClick={() => requireAuth ? requireAuth(onAICoach) : onAICoach()}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"></div>
                  
                  <CardHeader className="text-center relative z-10 pb-4">
                    <div className="relative mx-auto mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                      <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-full w-14 h-14 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 transform group-hover:scale-110">
                        <Brain className="h-7 w-7 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg animate-bounce">
                        <Sparkles className="h-3 w-3" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                      🧠 AI Coach
                    </CardTitle>
                    <CardDescription className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                      Get personalized coaching on speech, grammar, and content analysis
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Main Menu Cards - Horizontal Layout */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Explore More Options</h2>
                <p className="text-gray-600">Discover all debate modes and features</p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-w-none">
                {/* Debate Modes Card */}
                <Card className="relative overflow-hidden border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-blue-50 to-white backdrop-blur-sm min-h-[480px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-blue-500 opacity-0"></div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"></div>
                  
                  <CardHeader className="relative z-10 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full blur-lg opacity-30"></div>
                        <div className="relative bg-gradient-to-r from-indigo-500 to-blue-500 p-4 rounded-xl shadow-lg">
                          <Target className="h-7 w-7 text-white" />
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-300 font-semibold px-3 py-1">
                        4 Modes
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold text-indigo-900 transition-colors mb-3">
                      🎯 Debate Modes
                    </CardTitle>
                    <CardDescription className="text-indigo-600 transition-colors text-base">
                      Choose your competition style and challenge level
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 relative z-10 px-6">
                    <button 
                      onClick={() => requireAuth ? requireAuth(onStartDebate) : onStartDebate()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-slate-50 transition-all duration-300 flex items-center space-x-4 border-2 border-gray-200 hover:border-gray-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-gray-700 to-gray-900 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Bot className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-gray-800">🤖 AI Debate</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-gray-700 mt-1">Challenge our fierce AI opponent</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-gray-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onDebateLive) : onDebateLive()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-blue-50 transition-all duration-300 flex items-center space-x-4 border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-indigo-900">⚡ Live Debate</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-indigo-700 mt-1">Real-time debates with peers</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-indigo-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onJoinMUN) : onJoinMUN()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 transition-all duration-300 flex items-center space-x-4 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Globe className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-purple-900">🌍 MUN Mode</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-purple-700 mt-1">Model United Nations simulation</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-purple-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onHumanDebate) : onHumanDebate()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 transition-all duration-300 flex items-center space-x-4 border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Eye className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-emerald-900">👥 Human vs Human</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-emerald-700 mt-1">Watch and learn from others</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-emerald-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                  </CardContent>
                </Card>

                {/* Activities & Learning Card */}
                <Card className="relative overflow-hidden border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-pink-50 to-white backdrop-blur-sm min-h-[480px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0"></div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"></div>
                  
                  <CardHeader className="relative z-10 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-30"></div>
                        <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-xl shadow-lg">
                          <BookOpen className="h-7 w-7 text-white" />
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-300 font-semibold px-3 py-1">
                        Learn & Grow
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold text-purple-900 transition-colors mb-3">
                      📚 Activities & Learning
                    </CardTitle>
                    <CardDescription className="text-purple-600 transition-colors text-base">
                      Enhance your speaking and debate skills
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 relative z-10 px-6">
                    <button 
                      onClick={() => requireAuth ? requireAuth(onPublicSpeaking) : onPublicSpeaking()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 flex items-center space-x-4 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-400 to-purple-400 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Mic className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-purple-900">🎭 Public Speaking</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-purple-700 mt-1">JAM sessions & group discussions</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-purple-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onResources) : onResources()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 flex items-center space-x-4 border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <BookOpen className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-indigo-900">📚 Resources</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-indigo-700 mt-1">Rules, techniques & guides</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-indigo-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onDebatesHub) : onDebatesHub()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 flex items-center space-x-4 border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Newspaper className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-blue-900">📰 Debates Hub</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-blue-700 mt-1">Articles, videos & insights</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-blue-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                  </CardContent>
                </Card>

                {/* Manage & Track Card */}
                <Card className="relative overflow-hidden border-2 border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-white backdrop-blur-sm min-h-[480px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 opacity-0"></div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"></div>
                  
                  <CardHeader className="relative z-10 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full blur-lg opacity-30"></div>
                        <div className="relative bg-gradient-to-r from-teal-500 to-cyan-500 p-4 rounded-xl shadow-lg">
                          <Settings className="h-7 w-7 text-white" />
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-teal-100 text-teal-700 border-teal-300 font-semibold px-3 py-1">
                        Organize
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold text-teal-900 transition-colors mb-3">
                      ⚙️ Manage & Track
                    </CardTitle>
                    <CardDescription className="text-teal-600 transition-colors text-base">
                      Organize debates and track your progress
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 relative z-10 px-6">
                    <button 
                      onClick={() => requireAuth ? requireAuth(onCreateDebateRoom) : onCreateDebateRoom()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 transition-all duration-300 flex items-center space-x-4 border-2 border-teal-200 hover:border-teal-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Settings className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-teal-900">🏛️ Create Room</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-teal-700 mt-1">Custom topics & debate formats</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-teal-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onDebateHistory) : onDebateHistory()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 transition-all duration-300 flex items-center space-x-4 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <History className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-purple-900">📜 Debate History</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-purple-700 mt-1">Review past performances</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-purple-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => requireAuth ? requireAuth(onViewEvents) : onViewEvents()}
                      className="w-full text-left p-5 rounded-xl hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 transition-all duration-300 flex items-center space-x-4 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-lg transform hover:scale-102 group/btn"
                    >
                      <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 p-3 rounded-xl shadow-md group-hover/btn:shadow-lg transition-all duration-300">
                        <Calendar className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-base text-gray-900 group-hover/btn:text-cyan-900">🎪 Events</p>
                        <p className="text-sm text-gray-600 group-hover/btn:text-cyan-700 mt-1">Competitions & tournaments</p>
                      </div>
                      <div className="text-gray-400 group-hover/btn:text-cyan-600 transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Additional Features Section */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Track & Analyze</h2>
                <p className="text-gray-600">Monitor your progress and get insights</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-none">
                {/* Recent Debates */}
                <RecentDebatesCard />

                {/* Freud Analysis */}
                <FreudAnalysisCard />
              </div>
            </div>

            {/* Call to Action */}
            <Card className="card-shadow-lg border-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
              <CardContent className="p-8">
                <div className="max-w-xl mx-auto">
                  <h3 className="text-2xl font-bold mb-3">Ready to Start Your Debate Journey?</h3>
                  <p className="text-indigo-100 mb-6">
                    Choose from AI debates, live competitions, or MUN simulations to enhance your skills.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button 
                      className="bg-white text-indigo-600 hover:bg-gray-100 font-medium px-6"
                      onClick={() => requireAuth ? requireAuth(onStartDebate) : onStartDebate()}
                    >
                      Start AI Debate
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-white text-white hover:bg-white hover:text-indigo-600 font-medium px-6"
                      onClick={() => requireAuth ? requireAuth(onDebateLive) : onDebateLive()}
                    >
                      Join Live Room
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>


        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
