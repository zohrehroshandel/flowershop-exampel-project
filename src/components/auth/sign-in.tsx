import { useForm, type SubmitHandler } from "react-hook-form";

type FormValues = {
	phoneNumber: string;
	userName: string;
};

export default function SignIN() {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValues>();

	const onSubmit: SubmitHandler<FormValues> = (data) => {
		console.log(data);
	};

	const toEnglishDigits = (str: string): string => {
		return str
			.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString())
			.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
	};

	return (
		<>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="w-115 h-fit bg-[#F7F8FA] rounded-3xl lg:shadow-2xl p-10 flex flex-col justify-between"
			>
				<div className="flex flex-col gap-2">
					<div className="font-normal text-gray-700">
						نام کاربری خود را وارد کنید:
					</div>
					<input
						type="text"
						className="border-2 border-orange-600 bg-white outline-none rounded-xl pr-3 w-full h-12 placeholder:font-normal placeholder:text-gray-400 placeholder:text-sm"
						placeholder="نام کاربری"
						{...register("userName", {
							required: "نام کاربری الزامی است",
						})}
					/>
					{errors.phoneNumber && (
						<p className="text-red-600 font-medium">
							{errors.phoneNumber.message}
						</p>
					)}
				</div>
				<div className="flex flex-col gap-2">
					<div className="font-normal text-gray-700">
						شماره موبایل خود را وارد کنید:
					</div>
					<input
						type="text"
						className="border-2 border-orange-600 bg-white outline-none rounded-xl pr-3 w-full h-12 placeholder:font-normal placeholder:text-gray-400 placeholder:text-sm"
						placeholder="شماره همراه"
						{...register("phoneNumber", {
							required: "شماره تلفن الزامی است",
							pattern: {
								value: /^09\d{9}$/,
								message: "شماره نامعتبر است",
							},
							onChange: (e) => {
								e.target.value = toEnglishDigits(e.target.value);
							},
						})}
					/>
					{errors.phoneNumber && (
						<p className="text-red-600 font-medium">
							{errors.phoneNumber.message}
						</p>
					)}
				</div>
				<div className="flex flex-col gap-8">
					<p className="text-sm">
						با عضویت در فلور تمامی{" "}
						<span className="text-blue-400">قوانین و مقرارت</span> را می پذیرم.
					</p>
					<button
						className="bg-[#454CA1] w-full text-center text-white font-medium py-4 rounded-xl cursor-pointer"
						type="submit"
					>
						ثبت نام
					</button>
				</div>
			</form>
		</>
	);
}
