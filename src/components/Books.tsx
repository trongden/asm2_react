import { useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import React from 'react'
import { BookService } from '../services/Book';

export const Books = () => {
    const queryClient = useQueryClient();
    const { data: books} = useQuery({
        queryKey: ['books'],
        queryFn: BookService.fetchBooks,
    })
    const mutation = useMutation({
    mutationFn: BookService.deleteBooks,
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['books'] });
    }
});

    const handleDelete = (id: number) => async() => {
        mutation.mutate(id)
    }
  return (
    <div>Books</div>
  )
}
