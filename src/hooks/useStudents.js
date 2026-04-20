import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setStudents(data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addStudent = async (student) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('students')
        .insert([student])
        .select();

      if (error) throw error;
      setStudents((prev) => [data[0], ...prev]);
      return { data: data[0], error: null };
    } catch (e) {
      setError(e.message);
      return { data: null, error: e.message };
    } finally {
      setLoading(false);
    }
  };

  const updateStudent = async (id, updates) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('students')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? data[0] : s))
      );
      return { data: data[0], error: null };
    } catch (e) {
      setError(e.message);
      return { data: null, error: e.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setStudents((prev) => prev.filter((s) => s.id !== id));
      return { error: null };
    } catch (e) {
      setError(e.message);
      return { error: e.message };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return {
    students,
    loading,
    error,
    refresh: fetchStudents,
    addStudent,
    updateStudent,
    deleteStudent,
  };
};
