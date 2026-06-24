import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Login from "./login";
import SignIN from "./sign-in";

function Auth() {
	const [searchParams, setSearchParams] = useSearchParams();
	const status = searchParams.get("status") || "login";
	useEffect(() => {
		console.log(searchParams.get("status"));
	}, [searchParams]);
	return (
		<div className="w-full h-screen bg-[#F7F8FA] flex flex-col justify-center lg:items-center">
			{status === "login" ? <Login /> : <SignIN />}
			<div className=" flex justify-center items-center gap-2">
				<button
					onClick={() => setSearchParams({ status: "sign-in" })}
					className="text-red-400"
				>
					ثبت نام
				</button>
				<p>|</p>
				<button
					onClick={() => setSearchParams({ status: "login" })}
					className="text-blue-400"
				>
					ورود
				</button>
			</div>
		</div>
	);
}

export default Auth;
