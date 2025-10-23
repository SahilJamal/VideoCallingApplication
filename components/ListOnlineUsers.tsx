"use client";

import { useSocket } from '@/context/SocketContext'
import { useUser } from '@clerk/nextjs';
import Avatar from './Avatar';

const ListOnlineUsers = () => {
  const { user } = useUser();
  const { onlineUsers,handleCall } = useSocket();

  return (
    <div className='flex border-b-primary/10 w-full items-center pb-2 gap-3'>
      {onlineUsers??length > 0 ? (
        onlineUsers?.map((obj) => {
          if(obj.profile.id === user?.id) return null;
          const name = obj.profile.fullName?.split(' ')[0] || 'Anonymous';
          return (
            <div key={obj.userId} onClick={()=>handleCall(obj)} className='flex flex-col items-center gap-1 cursor-pointer'>
              <Avatar src={obj.profile.imageUrl} />
              <div>{name}</div>
            </div>
          );
        })
      ) : (
        <div>No users online</div>
      )}
    </div>
  );
};

export default ListOnlineUsers;
