// Backend connectivity status indicator component
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

export const BackendConnectivityStatus: React.FC = () => {
  const { actor, isFetching: isActorFetching } = useActor();

  const { data: status, isLoading } = useQuery({
    queryKey: ['backend-connectivity'],
    queryFn: async () => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      try {
        await actor.heartbeat();
        return 'connected';
      } catch (error) {
        console.error('Backend connectivity check failed:', error);
        return 'unreachable';
      }
    },
    enabled: !!actor && !isActorFetching,
    retry: 2,
    retryDelay: 1000,
    refetchInterval: 30000, // Check every 30 seconds
  });

  if (isLoading || isActorFetching) {
    return (
      <Badge variant="secondary" className="gap-1.5">
        <Loader2 className="h-3 w-3 animate-spin" />
        Checking backend…
      </Badge>
    );
  }

  if (status === 'connected') {
    return (
      <Badge variant="default" className="gap-1.5 bg-green-600 hover:bg-green-700">
        <CheckCircle2 className="h-3 w-3" />
        Backend connected
      </Badge>
    );
  }

  return (
    <Badge variant="destructive" className="gap-1.5">
      <XCircle className="h-3 w-3" />
      Backend unreachable
    </Badge>
  );
};
