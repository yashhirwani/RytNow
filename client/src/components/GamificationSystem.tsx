import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Trophy, Star, Zap, Medal, Award, Target, Crown, Flame } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface UserStats {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalPoints: number;
  streak: number;
  completedActivities: number;
  socialConnections: number;
}

export const GamificationSystem: React.FC = () => {
  const { toast } = useToast();
  const [userStats, setUserStats] = useState<UserStats>({
    level: 7,
    currentXP: 1250,
    nextLevelXP: 1500,
    totalPoints: 8420,
    streak: 12,
    completedActivities: 34,
    socialConnections: 18
  });

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'social_butterfly',
      title: 'Social Butterfly',
      description: 'Connect with 20 new people',
      icon: <Star className="w-5 h-5 text-yellow-500" />,
      progress: 18,
      maxProgress: 20,
      unlocked: false,
      points: 500,
      rarity: 'rare'
    },
    {
      id: 'activity_master',
      title: 'Activity Master',
      description: 'Complete 50 activities',
      icon: <Trophy className="w-5 h-5 text-gold-500" />,
      progress: 34,
      maxProgress: 50,
      unlocked: false,
      points: 1000,
      rarity: 'epic'
    },
    {
      id: 'streak_legend',
      title: 'Streak Legend',
      description: 'Maintain a 30-day activity streak',
      icon: <Flame className="w-5 h-5 text-red-500" />,
      progress: 12,
      maxProgress: 30,
      unlocked: false,
      points: 2000,
      rarity: 'legendary'
    },
    {
      id: 'early_bird',
      title: 'Early Bird',
      description: 'Join 10 morning activities',
      icon: <Crown className="w-5 h-5 text-purple-500" />,
      progress: 7,
      maxProgress: 10,
      unlocked: false,
      points: 300,
      rarity: 'common'
    }
  ]);

  // Add interactive functions
  const handleClaimPoints = () => {
    const bonusPoints = 50;
    setUserStats(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + bonusPoints,
      currentXP: prev.currentXP + bonusPoints
    }));
    
    toast({
      title: "Daily Bonus Claimed! 🎉",
      description: `You earned ${bonusPoints} bonus points!`,
    });
  };

  const handleCompleteActivity = () => {
    setUserStats(prev => {
      const newStats = {
        ...prev,
        completedActivities: prev.completedActivities + 1,
        currentXP: prev.currentXP + 100,
        totalPoints: prev.totalPoints + 100
      };
      
      // Check for level up
      if (newStats.currentXP >= newStats.nextLevelXP) {
        newStats.level += 1;
        newStats.currentXP = newStats.currentXP - newStats.nextLevelXP;
        newStats.nextLevelXP = newStats.nextLevelXP + 500;
        
        toast({
          title: "🎊 LEVEL UP! 🎊",
          description: `Congratulations! You reached Level ${newStats.level}!`,
        });
      }
      
      return newStats;
    });
    
    // Update achievements
    setAchievements(prev => 
      prev.map(achievement => {
        if (achievement.id === 'activity_master') {
          const newProgress = achievement.progress + 1;
          const isNewlyUnlocked = !achievement.unlocked && newProgress >= achievement.maxProgress;
          
          if (isNewlyUnlocked) {
            toast({
              title: "🏆 Achievement Unlocked!",
              description: `${achievement.title} - ${achievement.points} points earned!`,
            });
          }
          
          return {
            ...achievement,
            progress: newProgress,
            unlocked: newProgress >= achievement.maxProgress
          };
        }
        return achievement;
      })
    );
    
    toast({
      title: "Activity Completed! ⭐",
      description: "You earned 100 XP and points!",
    });
  };

  const handleSocialConnect = () => {
    setUserStats(prev => ({
      ...prev,
      socialConnections: prev.socialConnections + 1,
      currentXP: prev.currentXP + 25,
      totalPoints: prev.totalPoints + 25
    }));
    
    // Update social butterfly achievement
    setAchievements(prev => 
      prev.map(achievement => {
        if (achievement.id === 'social_butterfly') {
          const newProgress = achievement.progress + 1;
          const isNewlyUnlocked = !achievement.unlocked && newProgress >= achievement.maxProgress;
          
          if (isNewlyUnlocked) {
            toast({
              title: "🏆 Achievement Unlocked!",
              description: `${achievement.title} - ${achievement.points} points earned!`,
            });
          }
          
          return {
            ...achievement,
            progress: newProgress,
            unlocked: newProgress >= achievement.maxProgress
          };
        }
        return achievement;
      })
    );
    
    toast({
      title: "New Connection! 👥",
      description: "You earned 25 XP for connecting with someone new!",
    });
  };

  const handleViewAllAchievements = () => {
    toast({
      title: "Achievement Gallery 🏆",
      description: "Opening complete achievement collection...",
    });
  };

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300';
      case 'rare': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400';
      case 'epic': return 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400';
      case 'legendary': return 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400';
    }
  };

  const getProgressColor = (progress: number, maxProgress: number) => {
    const percentage = (progress / maxProgress) * 100;
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* User Level and XP */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Level {userStats.level}</h3>
                <p className="text-purple-100">RytNow Champion</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{userStats.totalPoints.toLocaleString()}</p>
              <p className="text-purple-100">Total Points</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>XP Progress</span>
              <span>{userStats.currentXP} / {userStats.nextLevelXP}</span>
            </div>
            <Progress 
              value={(userStats.currentXP / userStats.nextLevelXP) * 100} 
              className="bg-white/20"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <Flame className="w-5 h-5 text-red-500" />
            </div>
            <p className="text-2xl font-bold">{userStats.streak}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Day Streak</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold">{userStats.completedActivities}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Activities</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold">{userStats.socialConnections}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Connections</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Achievements</h3>
          <Button variant="outline" size="sm" onClick={handleViewAllAchievements}>View All</Button>
        </div>
        
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <Card 
              key={achievement.id} 
              className={`${achievement.unlocked ? 'border-green-200 dark:border-green-800' : ''}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    achievement.unlocked ? 'bg-green-100 dark:bg-green-900/20' : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    {achievement.unlocked ? (
                      <Award className="w-6 h-6 text-green-500" />
                    ) : (
                      achievement.icon
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm">{achievement.title}</h4>
                      <Badge className={`text-xs ${getRarityColor(achievement.rarity)}`}>
                        {achievement.rarity}
                      </Badge>
                      {achievement.unlocked && (
                        <Badge className="text-xs bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                          +{achievement.points} XP
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                      {achievement.description}
                    </p>
                    
                    {!achievement.unlocked && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>{achievement.progress} / {achievement.maxProgress}</span>
                          <span>{Math.round((achievement.progress / achievement.maxProgress) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(achievement.progress, achievement.maxProgress)}`}
                            style={{ width: `${Math.min((achievement.progress / achievement.maxProgress) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Daily Challenges */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold">Daily Challenges</h3>
            <Badge variant="secondary" className="text-xs">Resets in 6h</Badge>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg">
              <div>
                <p className="font-medium text-sm">Join 2 new activities</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">1 / 2 completed</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400">
                  +100 XP
                </Badge>
                <Button size="sm" variant="outline" onClick={handleCompleteActivity} className="text-xs">
                  Complete
                </Button>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
              <div>
                <p className="font-medium text-sm">Make 1 new connection</p>
                <p className="text-xs text-green-600 dark:text-green-400">✓ Completed</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                  +50 XP
                </Badge>
                <Button size="sm" variant="outline" onClick={handleSocialConnect} className="text-xs">
                  Connect
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
              <div>
                <p className="font-medium text-sm">Claim daily bonus</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Free points available!</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                  +50 XP
                </Badge>
                <Button size="sm" onClick={handleClaimPoints} className="text-xs">
                  Claim
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};