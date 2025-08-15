import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const useCourseModules = (courseId: string) => {
  const [modules, setModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModules = async () => {
      if (!courseId) {
        console.error("No course ID provided");
        setLoading(false);
        return;
      }

      const { data: user, error: userError } = await supabase.auth.getUser();

      const userId = user?.user?.id;
  

      if (userError || !userId) {
        console.error("User not authenticated");
        setLoading(false);
        return;
      }

      // Step 1: Fetch course (optional validation)
      const { data: course, error: courseError } = await supabase
        .from("courses")
        .select("id, name")
        .eq("id", courseId)
        .single();

      if (courseError || !course) {
        console.error("Error fetching course:", courseError);
        setLoading(false);
        return;
      }

      // Step 2: Fetch sections and videos
      const { data: sections, error: sectionError } = await supabase
        .from("sections")
        .select(
          `
          id,
          title,
          description,
          videos (
            id,
            title,
            duration,
            video_url
          )
        `
        )
        .eq("course_id", courseId)
        .order("created_at", { ascending: true });

      if (sectionError || !sections) {
        console.error("Error fetching sections:", sectionError);
        setLoading(false);
        return;
      }

      // Step 3: Fetch user's video progress
      const { data: progress, error: progressError } = await supabase
        .from("user_video_progress")
        .select("video_id, is_completed")
        .eq("user_id", userId);

      if (progressError) {
        console.error("Error fetching video progress:", progressError);
      }

      const completedVideoIds = new Set(
        progress?.filter((p) => p.is_completed).map((p) => p.video_id)
      );

      // Step 4: Merge completion into sections & lessons
      const mapped = sections.map((section: any) => {
        const lessons = (section.videos || []).map((video: any) => ({
          ...video,
          completed: completedVideoIds.has(video.id),
        }));

        const isSectionCompleted =
          lessons.length > 0 &&
          lessons.every((lesson: any) => lesson.completed);

        return {
          id: section.id,
          title: section.title,
          duration: "", // optional
          worksheet: section.description,
          lessons,
          completed: isSectionCompleted,
        };
      });

      setModules(mapped);
      setLoading(false);
    };

    fetchModules();
  }, [courseId]);

  return { modules, loading };
};
