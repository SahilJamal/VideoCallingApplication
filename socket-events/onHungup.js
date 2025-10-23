import { io } from "../server.js";
const onHungup = async (data) => {
  let socketIdToEmitTo;

  if (data.ongoingCall.participants.caller.userId === data.userHungingupId) {
    socketIdToEmitTo = data.ongoingCall.participants.receiver.socketId;
  } else {
    socketIdToEmitTo = data.ongoingCall.participants.caller.socketId;
  }

  if (socketIdToEmitTo) {
    io.to(socketIdToEmitTo).emit("hungup");
  }
};

export default onHungup;
