import Image from "next/image";
import Note from "../components/Description";
import LeftNote from "../components/Records";
import PersonalInfo from "../components/Information";
import Option from "../components/Options";
export default function home() {
  return (
    <div className="bg-zinc-900 min-h-screen flex flex-col">
      <div>
        <img
          src="/Image/black.jpeg"
          alt="background"
          className="w-full h-64 object-cover"
        />

        <div className="absolute top-10 right-10 w-80 h-170 bg-yellow-500 p-6 shadow-lg rounded-lg">
          <img
            src="/Image/porof.jpg"
            alt="پروف"
            className="rounded-full ml-20"
            width={120}
          />
          <h2 className="text-xl font-bold text-center mt-5 mb-8">
            Mohammad Shirzade
          </h2>
          <hr />
          <hr />
          <PersonalInfo
            line1="Dob:  2006/9/7"
            line2="Marital status: Single"
            line3="military service:  Studying"
          />
          <br />
          <PersonalInfo
            line1="Email: morfin123456abc@gmail.com"
            line2="phone: 09922908224"
            line3="location: Ardabil, Iran"
          />
          <br />
          <PersonalInfo
            line1="Resume summary"
            line2="I am currently studying programming and hope to be able to present beautiful resumes in the not too distant future."
            line3=""
          />
          <Option name1="React" name2="JavaScript" name3="front end" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row flex-1">
        <div className="w-full mr-25 p-6 flex flex-col">
          <h2 className="text-lg text-right font-bold text-yellow-400 mb-5">
            Educational records
          </h2>
          <div className="flex flex-row">
            <LeftNote
              title="ICDL certificate"
              line1="Institution: Vocational Technical"
              line2="Ardabil, Iran"
              line3="2020,2021"
              line4=""
            />
            <LeftNote
              title="Accounting student"
              line1="University: Islamic Azad of Ardabil"
              line2="Iran, Ardabil"
              line3=""
              line4=""
            />
            <Note
              title="Diploma in Interior Architecture"
              line1="Category: Building Drawing"
              line2="Institution: Technical and Vocational"
              line3="Iran, Ardabil"
              line4="2024,2025"
            />
          </div>
          <h2 className="text-lg text-right font-bold text-yellow-400 mt-3 mb-5">
            Career records
          </h2>
          <Note
            title="I am currently a programming student."
            line1=""
            line2=""
            line3=""
            line4=""
          />
        </div>
        <div className="hidden md:block md:w-1/3 "></div>
      </div>
    </div>
  );
}
