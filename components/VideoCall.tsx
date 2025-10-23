"use client";
import { useSocket } from "@/context/SocketContext";
import React, { useCallback, useEffect, useState } from "react";
import VideoContainer from "./VideoContainer";
import { MdMic, MdMicOff, MdVideocam, MdVideocamOff } from "react-icons/md";
const VideoCall = () => {
  const { localStream, peer, ongoingCall, handleHungup, isCallEnded } =
    useSocket();

  const [isMicOn, setIsMicOn] = useState<boolean>(true);
  const [isVidOn, setIsVidOn] = useState<boolean>(true);

  useEffect(() => {
    if (localStream) {
      const vidoeTrack = localStream.getVideoTracks()[0];
      setIsVidOn(vidoeTrack.enabled);
      const audiotrack = localStream.getAudioTracks()[0];
      setIsMicOn(audiotrack.enabled);
    }
  }, [localStream]);

  const toggleCamera = useCallback(() => {
    if (localStream) {
      const vidoeTrack = localStream.getVideoTracks()[0];
      vidoeTrack.enabled = !vidoeTrack.enabled;
      setIsVidOn(vidoeTrack.enabled);
    }
  }, [localStream]);

  const toggleMic = useCallback(() => {
    if (localStream) {
      const audiotrack = localStream.getAudioTracks()[0];
      audiotrack.enabled = !audiotrack.enabled;
      setIsMicOn(audiotrack.enabled);
    }
  }, [localStream]);

  const isOnCall = localStream && peer && ongoingCall ? true : false;

  if (isCallEnded) {
    return <div className="mt-5 text-rose-500 text-center">Call Ended</div>;
  }

  if (!localStream && !peer) return;
  return (
    <div>
      <div className="mt-4 relative">
        {localStream && (
          <VideoContainer
            stream={localStream}
            isLocalStream={true}
            isOnCall={isOnCall}
          />
        )}
        {peer && peer.stream && (
          <VideoContainer
            stream={peer.stream}
            isLocalStream={false}
            isOnCall={isOnCall}
          />
        )}
      </div>
      <div className="mt-8 flex items-center justify-center">
        <button onClick={toggleMic}>
          {isMicOn ? <MdMic size={28} /> : <MdMicOff size={28} />}
        </button>
        <button
          className="px-4 py-2 bg-rose-500 text-white rounded mx-4"
          onClick={() => handleHungup({ ongoingCall, isEmitHungUp: true })}
        >
          End Call
        </button>
        <button onClick={toggleCamera}>
          {!isVidOn ? <MdVideocamOff size={28} /> : <MdVideocam size={28} />}
        </button>
      </div>
    </div>
  );
};

export default VideoCall;
