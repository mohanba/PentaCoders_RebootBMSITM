import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function App() {
  const [location, setLocation] = useState("Entrance");
  const [message, setMessage] = useState("Welcome to BLE Voice Navigation");

  const locations = ["Entrance", "Lobby", "Cafeteria", "Restroom", "Library", "Exit"];

  // Simulate beacon positioning updates with named locations
  useEffect(() => {
    const interval = setInterval(() => {
      const newLocation = locations[Math.floor(Math.random() * locations.length)];
      setLocation(newLocation);
      setMessage(`You are near the ${newLocation}`);
      speak(`You are now near the ${newLocation}`);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Voice guidance using Web Speech API
  const speak = (text) => {
    const synth = window.speechSynthesis;
    if (synth) {
      const utter = new SpeechSynthesisUtterance(text);
      synth.speak(utter);
    }
  };

  const guideToExit = () => {
    const msg = "Guiding you to the nearest exit. Please move straight for 20 steps.";
    setMessage(msg);
    speak(msg);
  };

  const tellTime = () => {
    const now = new Date();
    const timeMsg = `The current time is ${now.toLocaleTimeString()}`;
    setMessage(timeMsg);
    speak(timeMsg);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <Card className="w-full max-w-md shadow-2xl rounded-2xl">
        <CardContent className="space-y-4 p-6 text-center">
          <h1 className="text-2xl font-bold">BLE Voice-Guided Navigation</h1>
          <p className="text-gray-700">{message}</p>

          <div className="space-y-2">
            <Button onClick={guideToExit} className="w-full">Guide to Exit</Button>
            <Button onClick={() => speak("Weather today is sunny with mild temperature.")} className="w-full">
              Get Weather Update
            </Button>
            <Button onClick={tellTime} className="w-full">Tell Time</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
