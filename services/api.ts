
import { supabase } from '../lib/supabase';
import { Course, Column, Profile, Lesson } from '../types';

export const api = {
    // Courses
    async getCourses() {
        const { data, error } = await supabase
            .from('courses')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data as Course[];
    },

    async getFeaturedCourse() {
        // Logic to pick a featured course (e.g., newest one marked as 'advanced')
        // For now just picking the first one
        const { data, error } = await supabase
            .from('courses')
            .select('*')
            .limit(1)
            .single();

        if (error) throw error;
        return data as Course;
    },

    // Columns
    async getColumns() {
        const { data, error } = await supabase
            .from('columns')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data as Column[];
    },

    // Course Details
    async getCourseDetails(courseId: string) {
        const { data, error } = await supabase
            .from('courses')
            .select('*')
            .eq('id', courseId)
            .single();

        if (error) throw error;
        return data as Course;
    },

    async getCourseLessons(courseId: string) {
        const { data, error } = await supabase
            .from('lessons')
            .select('*')
            .eq('course_id', courseId)
            .order('order_index', { ascending: true });

        if (error) throw error;
        return data as Lesson[];
    },

    // Profile (mock user ID check or just fetch first profile for demo)
    async getUserProfile() {
        // In a real app we would use supabase.auth.getUser()
        // For now we try to fetch a profile if one exists
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows
            if (data) return data as Profile;
        }

        // Return dummy profile if no auth or no profile found
        return {
            id: 'mock-id',
            full_name: '게스트 사용자',
            points: 0,
            avatar_url: ''
        } as Profile;
    }
};
