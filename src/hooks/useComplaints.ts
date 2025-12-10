import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

export type ComplaintCategory = 'electrical' | 'plumbing' | 'wifi' | 'housekeeping' | 'maintenance';
export type ComplaintStatus = 'pending' | 'in_progress' | 'resolved';

export interface DbComplaint {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  images: string[];
  resolution_description: string | null;
  resolution_images: string[];
  rating: number | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface ComplaintWithProfile extends DbComplaint {
  student_name?: string;
  hostel_block?: string | null;
  room_number?: string | null;
}

export function useComplaints() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [complaints, setComplaints] = useState<ComplaintWithProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    if (!user) {
      setComplaints([]);
      setLoading(false);
      return;
    }

    try {
      // First get complaints
      const { data: complaintsData, error: complaintsError } = await supabase
        .from('complaints')
        .select('*')
        .order('created_at', { ascending: false });

      if (complaintsError) throw complaintsError;

      if (!complaintsData || complaintsData.length === 0) {
        setComplaints([]);
        setLoading(false);
        return;
      }

      // Get unique user IDs
      const userIds = [...new Set(complaintsData.map(c => c.user_id))];

      // Fetch profiles for those users
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('user_id, full_name, hostel_block, room_number')
        .in('user_id', userIds);

      // Create a map of user_id to profile
      const profilesMap = new Map(
        profilesData?.map(p => [p.user_id, p]) || []
      );

      // Combine complaints with profile data
      const complaintsWithProfiles = complaintsData.map(complaint => ({
        ...complaint,
        student_name: profilesMap.get(complaint.user_id)?.full_name || 'Unknown',
        hostel_block: profilesMap.get(complaint.user_id)?.hostel_block,
        room_number: profilesMap.get(complaint.user_id)?.room_number,
      }));

      setComplaints(complaintsWithProfiles);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      toast({
        title: 'Error',
        description: 'Failed to load complaints',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();

    // Set up realtime subscription
    const channel = supabase
      .channel('complaints-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'complaints',
        },
        () => {
          fetchComplaints();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const createComplaint = async (data: {
    title: string;
    description: string;
    category: ComplaintCategory;
    images?: string[];
  }) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase.from('complaints').insert({
      user_id: user.id,
      title: data.title,
      description: data.description,
      category: data.category,
      images: data.images || [],
    });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit complaint',
        variant: 'destructive',
      });
      return { error };
    }

    toast({
      title: 'Complaint Submitted!',
      description: 'Your complaint has been registered and forwarded to the relevant department.',
    });

    return { error: null };
  };

  const updateComplaintStatus = async (id: string, status: ComplaintStatus) => {
    const { error } = await supabase
      .from('complaints')
      .update({ status })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update status',
        variant: 'destructive',
      });
      return { error };
    }

    toast({
      title: 'Status Updated',
      description: `Complaint marked as ${status.replace('_', ' ')}`,
    });

    return { error: null };
  };

  const resolveComplaint = async (id: string, resolutionDescription: string, resolutionImages?: string[]) => {
    const { error } = await supabase
      .from('complaints')
      .update({
        status: 'resolved' as ComplaintStatus,
        resolution_description: resolutionDescription,
        resolution_images: resolutionImages || [],
      })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to resolve complaint',
        variant: 'destructive',
      });
      return { error };
    }

    toast({
      title: 'Complaint Resolved!',
      description: 'The student has been notified.',
    });

    return { error: null };
  };

  const rateComplaint = async (id: string, rating: number) => {
    const { error } = await supabase
      .from('complaints')
      .update({ rating })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit rating',
        variant: 'destructive',
      });
      return { error };
    }

    toast({
      title: 'Thank you!',
      description: 'Your rating has been submitted.',
    });

    return { error: null };
  };

  return {
    complaints,
    loading,
    createComplaint,
    updateComplaintStatus,
    resolveComplaint,
    rateComplaint,
    refetch: fetchComplaints,
  };
}
