import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AudioManager from '../utils/AudioManager';

// ... existing code ...

  useEffect(() => {
    // Start playing game music when component mounts
    AudioManager.playMusic('gameTheme');

    return () => {
      // Stop the music when component unmounts
      AudioManager.stopMusic();
    };
  }, []);

  useEffect(() => {
    socket.on('gameStart', () => {
      AudioManager.playSound('gameStart');
    });

    socket.on('roundStart', () => {
      AudioManager.playSound('roundStart');
    });

    socket.on('correctAnswer', () => {
      AudioManager.playSound('correct');
    });

    socket.on('wrongAnswer', () => {
      AudioManager.playSound('wrong');
    });

    socket.on('levelUp', () => {
      AudioManager.playSound('levelUp');
    });

    socket.on('gameEnd', () => {
      AudioManager.playSound('gameEnd');
      AudioManager.stopMusic();
    });

    // Cleanup socket listeners
    return () => {
      socket.off('gameStart');
      socket.off('roundStart');
      socket.off('correctAnswer');
      socket.off('wrongAnswer');
      socket.off('levelUp');
      socket.off('gameEnd');
    };
  }, [socket]);

  const handleAnswerSubmit = (answer) => {
    AudioManager.playSound('buttonClick');
    socket.emit('submitAnswer', { answer, roomId });
  };

// ... existing code ... 