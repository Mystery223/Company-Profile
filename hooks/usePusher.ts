import { useEffect } from 'react';
import { getPusherClient } from '@/lib/realtime/pusher-client';

export const usePusher = (channelName: string, eventName: string, callback: (data: any) => void) => {
    useEffect(() => {
        const client = getPusherClient();
        if (!client || !channelName || !eventName) return;

        const channel = client.subscribe(channelName);

        channel.bind(eventName, callback);

        return () => {
            channel.unbind(eventName, callback);
            client.unsubscribe(channelName);
        };
    }, [channelName, eventName, callback]);
};
