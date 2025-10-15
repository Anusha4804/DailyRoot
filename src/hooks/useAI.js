import { useState, useEffect, useCallback } from 'react';
import aiService from '../services/aiService';

/**
 * Custom hook for AI features in Habit Tracker
 * Provides AI insights, motivation, and suggestions
 */
const useAI = (habits = []) => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Generate AI insights
  const generateInsights = useCallback(() => {
    setLoading(true);
    
    setTimeout(() => {
      const aiInsights = aiService.generateInsights(habits);
      setInsights(aiInsights);
      setLastUpdate(new Date());
      setLoading(false);
    }, 500);
  }, [habits]);

  // Auto-generate insights when habits change
  useEffect(() => {
    generateInsights();
  }, [habits.length]);

  // Refresh insights manually
  const refresh = useCallback(() => {
    generateInsights();
  }, [generateInsights]);

  // Get chat response
  const getChatResponse = useCallback((message) => {
    return aiService.generateChatResponse(message, habits);
  }, [habits]);

  // Get motivational quote
  const getQuote = useCallback(() => {
    return aiService.getRandomQuote();
  }, []);

  // Get habit suggestion
  const getSuggestion = useCallback(() => {
    return aiService.getSuggestion(habits);
  }, [habits]);

  // Get personalized tips
  const getTips = useCallback(() => {
    if (!insights) return [];
    return aiService.getPersonalizedTips(habits, insights);
  }, [habits, insights]);

  return {
    insights,
    loading,
    lastUpdate,
    refresh,
    getChatResponse,
    getQuote,
    getSuggestion,
    getTips,
  };
};

export default useAI;