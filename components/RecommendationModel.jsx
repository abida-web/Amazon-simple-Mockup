import Link from "next/link";
import React from "react";

const RecommendationModel = () => {
  return (
    <div className="mt-10">
      <div className="flex flex-col items-center justify-center  border-t border-yellow-400">
        <h1 className="text-4xl mt-3 font-semibold">
          See personalized recommendations
        </h1>
        <Link href="/sign-in">
          <button className="bg-yellow-400 py-2 px-15 rounded-full text-black mt-3">
            Sign in
          </button>
        </Link>
        <p>
          New here?{" "}
          <Link href="/sign-up">
            <span className="text-yellow-400">Create Account</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RecommendationModel;
