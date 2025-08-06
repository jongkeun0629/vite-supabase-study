import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const useAuth = () => {
  const [session, setSession] = useState(null);

  // 로그인(이메일. Otp: 받은 메일 확인)
  const signInWithEmail = async (email) => {
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) {
      alert("로그인 이메일 전송 실패: ", error.message);
    } else {
      alert("로그인 링크가 이메일로 전송되었습니다.");
    }
  };

  // 로그아웃
  const signOut = () => supabase.auth.signOut();

  useEffect(() => {
    // 세션 유무 확인
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // 중간중간 세션 상태 확인
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // 연결 해제
    return () => subscription.unsubscribe();
  }, []);

  return { session, signInWithEmail, signOut };
};

export default useAuth;
