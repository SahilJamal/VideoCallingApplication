"use client";
import { useSocket } from "@/context/SocketContext";
import React from "react";
import Avatar from "./Avatar";
import { MdCall, MdCallEnd } from "react-icons/md";

const CallNotification = () => {
  const { ongoingCall, handleJoinCall, handleHungup } = useSocket();

  if (!ongoingCall?.isRinging) return;
  return (
    <div className="fixed inset-0 bg-slate-500/70 flex items-center justify-center">
      <div className="bg-white min-w-[300px] min-h-[100px] flex flex-col items-center justify-center rounded p-4">
        <div className="flex flex-col items-center">
          <Avatar src={ongoingCall.participants?.caller.profile.imageUrl} />
          <h3>
            {ongoingCall.participants.caller.profile.fullName?.split(" ")[0]}
          </h3>
        </div>
        <p className="text-sm mb-2">Imcoming Call</p>
        <div className="flex gap-8">
          <button
            onClick={() => handleJoinCall(ongoingCall)}
            className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white"
          >
            <MdCall size={24} />{" "}
          </button>
          <button
            onClick={() => handleHungup({ ongoingCall, isEmitHungUp: true })}
            className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white"
          >
            <MdCallEnd size={24} />{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallNotification;
