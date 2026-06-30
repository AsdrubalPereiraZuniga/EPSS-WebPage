import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="bg-[#f4f7f6] flex flex-col items-center justify-center h-screen">
      <div className="flex items-center justify-center w-full max-w-3xl"> {/* Ajuste de tamaño más grande */}
        <SignIn
          appearance={{
            elements: {
              //Ocultar elementos no deseados
              headerSubtitle: "hidden",
              footer: "hidden",
              poweredBy: "hidden",
              buttonArrowIcon: "hidden",
              dividerLine: "hidden",
              formFieldRadioLabel: "hidden",
              footerActionLink: "hidden",
              dividerText: "hidden",

              rootBox: "bg-transparent",
              cardBox: "bg-white",
              card: "flex flex-col gap-2 p-12 bg-white rounded-2xl",

              form: "flex flex-col gap-4",
              headerTitle: "text-[#076986] text-center text-2xl font-bold",

              formFieldInput:
                "bg-[#f4f7f6]",

              formButtonPrimary:
                "mt-4 bg-[#0193bd] text-white p-3 rounded-lg w-full hover:bg-[#0a8ab8]",

              otpCodeFieldInput: "text-gray-700",

              formResendCodeLink: "text-[#076986] mt-4 hover:underline",
              
              checkbox: "hidden",

              main: "gap-4",
            },
          }}
          //redirectUrl="/dashboard"
        />
      </div>
    </div>
  );
}
