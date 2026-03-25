import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const user = JSON.parse(localStorage.getItem("user"));

localStorage.setItem(
  "user",
  JSON.stringify({
    ...user,
    subscriptionStatus: "active",
  })
);

const Success = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const sessionId = params.get("session_id");

  useEffect(() => {
    const confirm = async () => {
      const res = await fetch(
        `https://golf-platform-4x85.onrender.com/api/subscription/confirm?session_id=${sessionId}`
      );

      const data = await res.json();

      if (data.success) {
        alert("Subscription Activated 🎉");
        navigate("/dashboard");
      }
    };

    if (sessionId) confirm();
  }, [sessionId]);

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <h1 className="text-3xl">Processing Payment...</h1>
    </div>
  );
};

export default Success;