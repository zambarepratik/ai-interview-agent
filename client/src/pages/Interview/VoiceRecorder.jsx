import { useRef, useState } from "react";
import axios from "axios";


function VoiceRecorder({ answer, setAnswer }) {

    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);


    const startRecording = async () => {

        try {

            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });

            audioChunksRef.current = [];

            const mediaRecorder = new MediaRecorder(stream);

            mediaRecorderRef.current = mediaRecorder;


            mediaRecorder.ondataavailable = (event) => {

                if (event.data.size > 0) {

                    audioChunksRef.current.push(event.data);

                }

            };


            mediaRecorder.onstop = async () => {

                console.log("Recording stopped");

                const audioBlob = new Blob(
                    audioChunksRef.current,
                    {
                        type: "audio/webm"
                    }
                );

                console.log("Audio Blob:", audioBlob);


                // Stop microphone
                stream.getTracks().forEach(
                    (track) => track.stop()
                );


                await sendAudioToBackend(audioBlob);

            };


            mediaRecorder.start();

            setIsRecording(true);

            console.log("Recording started");

        } catch (error) {

            console.error(
                "Microphone Error:",
                error
            );

            alert(
                "Microphone permission is required."
            );

        }

    };


    const stopRecording = () => {

        if (
            mediaRecorderRef.current &&
            mediaRecorderRef.current.state !== "inactive"
        ) {

            mediaRecorderRef.current.stop();

            setIsRecording(false);

        }

    };


    const sendAudioToBackend = async (audioBlob) => {

        try {

            setIsProcessing(true);

            console.log(
                "Sending audio to backend..."
            );


            const formData = new FormData();


            // VERY IMPORTANT:
            // Backend expects field name = "audio"

            formData.append(
                "audio",
                audioBlob,
                "answer.webm"
            );


            console.log(
                "FormData audio:",
                formData.get("audio")
            );


            const response = await axios.post(
                "http://127.0.0.1:8000/speech-to-text",
                formData
            );


            console.log(
                "Backend Response:",
                response.data
            );


            const transcript =
                response.data.transcript;


            if (transcript) {

                setAnswer(
                    (prev) =>
                        prev
                            ? `${prev} ${transcript}`
                            : transcript
                );

            }


        } catch (error) {

            console.error(
                "Speech-to-text Error:",
                error
            );


            if (error.response) {

                console.error(
                    "Status:",
                    error.response.status
                );

                console.error(
                    "Backend Response:",
                    error.response.data
                );

            }

            alert(
                "Unable to convert speech to text."
            );

        } finally {

            setIsProcessing(false);

        }

    };


    return (

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-xl font-bold text-blue-400">
                Voice Answer
            </h2>


            <div className="mt-5">

                {!isRecording ? (

                    <button
                        onClick={startRecording}
                        disabled={isProcessing}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-slate-600 px-6 py-3 rounded-xl text-white font-semibold"
                    >

                        🎤 Start Recording

                    </button>

                ) : (

                    <button
                        onClick={stopRecording}
                        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-white font-semibold"
                    >

                        ⏹ Stop Recording

                    </button>

                )}

            </div>


            <p className="text-slate-400 mt-4">

                {isProcessing
                    ? "Converting speech to text..."
                    : isRecording
                    ? "Listening... Speak now."
                    : "Click Start Recording and speak."
                }

            </p>

        </div>

    );

}


export default VoiceRecorder;