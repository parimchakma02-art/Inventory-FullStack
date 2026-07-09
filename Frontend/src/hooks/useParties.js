import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { partyService } from '../services/party.service';
import { getErrorMessageFromApi } from '../services/api';
import toast from 'react-hot-toast';

export function useParties(params = {}) {
  return useQuery({
    queryKey: ['parties', params],
    queryFn: () => partyService.list(params),
    select: (response) => response?.data?.data || response?.data || [],
    retry: 1,
  });
}

export function useCreateParty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => partyService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parties'] });
      toast.success('Party saved');
    },
    onError: (error) => toast.error(getErrorMessageFromApi(error)),
  });
}

export function useUpdateParty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => partyService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parties'] });
      toast.success('Party updated');
    },
    onError: (error) => toast.error(getErrorMessageFromApi(error)),
  });
}

export function useDeleteParty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => partyService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parties'] });
      toast.success('Party deleted');
    },
    onError: (error) => toast.error(getErrorMessageFromApi(error)),
  });
}
