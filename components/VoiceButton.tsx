import React, { useState, useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet, Animated, Platform, View } from 'react-native';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { Ionicons } from '@expo/vector-icons';
import { moderateScale } from '../utils/responsive';
import { useTheme } from '../theme/ThemeContext';

interface VoiceButtonProps {
    onResult: (text: string) => void;
    isListening: boolean;
    setIsListening: (listening: boolean) => void;
}

const VoiceButton: React.FC<VoiceButtonProps> = ({ onResult, isListening, setIsListening }) => {
    const scale = useRef(new Animated.Value(1)).current;
    const pulse = useRef(new Animated.Value(1)).current;
    const { colors } = useTheme();

    // Use a ref to track the latest onResult callback to avoid stale closures
    const onResultRef = useRef(onResult);

    useEffect(() => {
        onResultRef.current = onResult;
    }, [onResult]);

    useSpeechRecognitionEvent("start", () => {
        console.log('Voice.onSpeechStart');
    });

    useSpeechRecognitionEvent("end", () => {
        console.log('Voice.onSpeechEnd');
        setIsListening(false);
    });

    useSpeechRecognitionEvent("result", (event) => {
        console.log('Voice.onSpeechResults', event);
        if (event.results && event.results.length > 0) {
            // Take the first result or the highest confidence one
             const result = event.results[0]?.transcript;
             if (result) {
                onResultRef.current(result);
                stopListening();
             }
        }
    });

    useSpeechRecognitionEvent("error", (event) => {
        console.error('Voice.onSpeechError', event);
        setIsListening(false);
    });


    const startListening = async () => {
        try {
            const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
            if (!result.granted) {
                console.log("Microphone permission denied");
                return;
            }

            console.log('Starting Voice...');
            setIsListening(true);

            // Scale up button
            Animated.spring(scale, {
                toValue: 1.2,
                friction: 3,
                useNativeDriver: true,
            }).start();

            // Start pulsing animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulse, {
                        toValue: 1.2,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulse, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    })
                ])
            ).start();

            await ExpoSpeechRecognitionModule.start({
                lang: 'en-IN',
                interimResults: true,
            });
        } catch (e) {
            console.error('Voice.start error:', e);
            setIsListening(false);
        }
    };

    const stopListening = async () => {
        try {
            console.log('Stopping Voice...');
            setIsListening(false);

            // Reset Scale
            Animated.spring(scale, {
                toValue: 1,
                friction: 3,
                useNativeDriver: true,
            }).start();

            // Stop pulsing (reset to 1)
            pulse.setValue(1);

            await ExpoSpeechRecognitionModule.stop();
        } catch (e) {
            console.error('Voice.stop error:', e);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <Animated.View style={[styles.container, { transform: [{ scale }] }]}>
            <TouchableOpacity
                style={[
                    styles.button,
                    {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: isListening ? '#4285F4' : colors.border,
                        borderWidth: isListening ? 2 : 1
                    }
                ]}
                onPress={toggleListening}
                activeOpacity={0.8}
            >
                <Animated.View style={[{ transform: [{ scale: isListening ? pulse : 1 }] }]}>
                    <Ionicons
                        name={isListening ? "mic" : "mic-outline"}
                        size={moderateScale(24)}
                        color={isListening ? "#4285F4" : colors.textPrimary}
                    />
                </Animated.View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        // marginVertical: 20, // Removed to fit in headerActions
    },
    button: {
        width: moderateScale(40),
        height: moderateScale(40),
        borderRadius: moderateScale(20),
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default VoiceButton;
