import { User } from "@clerk/nextjs/server"
import Peer from 'simple-peer'

export type SocketUser = {
    userId: string;
    socketId: string;
    profile : User;
}

export type OngoingCall={
    participants: Participant;
    isRinging: boolean;
}

export type Participant = {
    caller: SocketUser;
    receiver: SocketUser;
}

export type PeerData = {
    peerConnection: Peer.Instance;
    stream: MediaStream | undefined;
    participantUser: SocketUser;
}