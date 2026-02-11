import React, { useState, useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet, Animated, PermissionsAndroid, Platform, View } from 'react-native';
import Voice, { SpeechResultsEvent, SpeechErrorEvent } from '@react-native-voice/voice';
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

    const onSpeechStart = (e: any) => {
        console.log('Voice.onSpeechStart', e);
    };

    const onSpeechEnd = (e: any) => {
        console.log('Voice.onSpeechEnd', e);
        setIsListening(false);
    };

    const onSpeechResults = (e: SpeechResultsEvent) => {
        console.log('Voice.onSpeechResults', e);
        if (e.value && e.value.length > 0) {
            onResultRef.current(e.value[0]);
            stopListening();
        }
    };

    const onSpeechError = (e: SpeechErrorEvent) => {
        console.error('Voice.onSpeechError', e);
        setIsListening(false);
    };

    const onSpeechVolumeChanged = (e: any) => {
        // console.log('Voice.onSpeechVolumeChanged', e);
    };

    const startListening = async () => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
                    {
                        title: "Microphone Permission",
                        message: "This app needs access to your microphone to transcribe your voice.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK"
                    }
                );
                if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                    console.log("Microphone permission denied");
                    return;
                }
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

            await Voice.start('en-IN');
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

            await Voice.stop();
        } catch (e) {
            console.error('Voice.stop error:', e);
        }
    };

    useEffect(() => {
        Voice.onSpeechStart = onSpeechStart;
        Voice.onSpeechEnd = onSpeechEnd;
        Voice.onSpeechResults = onSpeechResults;
        Voice.onSpeechError = onSpeechError;
        Voice.onSpeechVolumeChanged = onSpeechVolumeChanged;

        return () => {
            Voice.destroy().then(Voice.removeAllListeners);
        };
    }, []);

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
