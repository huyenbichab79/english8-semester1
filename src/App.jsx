import { useState } from "react";


import StudentStartPage from "./pages/StudentStartPage";
import TeacherDashboard from "./pages/TeacherDashboard";

import Grade8HomePage from "./pages/Grade8HomePage";

import Unit1Page from "./pages/Unit1Page";
import Unit2Page from "./pages/Unit2Page";
import Unit3Page from "./pages/Unit3Page";
import Unit4Page from "./pages/Unit4Page";
import Unit5Page from "./pages/Unit5Page";
import Unit6Page from "./pages/Unit6Page";

import Review1Page from "./pages/Review1Page";
import Review2Page from "./pages/Review2Page";



const pageComponents = {

  unit1: Unit1Page,

  unit2: Unit2Page,
  unit3: Unit3Page,
  unit4: Unit4Page,
  unit5: Unit5Page,
  unit6: Unit6Page,

  review1: Review1Page,
  review2: Review2Page,

};



// Những phần chưa mở khóa

const getLockedPages = () => {
  const unit1Done = localStorage.getItem("english8_unit1_completed") === "true";
  const unlockedAfterUnit1 = unit1Done ? [] : ["unit2"];
  return [
    ...unlockedAfterUnit1,
    "unit3",
    "unit4",
    "unit5",
    "unit6",
    "review1",
    "review2",
  ];
};



export default function App() {


  const [currentPage, setCurrentPage] = useState("home");


  const [studentInformation, setStudentInformation]
  =
  useState(null);



  const [teacherInformation, setTeacherInformation]
  =
  useState(null);





  const resetSession = () => {

    setCurrentPage("home");

    setStudentInformation(null);

    setTeacherInformation(null);

  };







  // Giáo viên

  if (teacherInformation) {

    return (

      <TeacherDashboard

        teacherInformation={
          teacherInformation
        }

        onSignedOut={
          resetSession
        }

      />

    );

  }







  // Chưa đăng nhập học sinh

  if (!studentInformation) {


    return (

      <StudentStartPage


        onStart={(information)=>{


          setStudentInformation(
            information
          );


          setCurrentPage(
            "home"
          );


        }}



        onTeacher={(information)=>{


          setTeacherInformation(
            information
          );


          setCurrentPage(
            "home"
          );


        }}


      />

    );


  }









  // Trang Home

  if (currentPage === "home") {


    return (

      <Grade8HomePage


        studentInformation={
          studentInformation
        }


        onOpenPage={(page)=>{


          // Chặn mở Unit và Review khóa


          if (
            getLockedPages().includes(page)
          ) {

            setCurrentPage(
              "home"
            );

            return;

          }



          setCurrentPage(
            page
          );


        }}



        onSignedOut={
          resetSession
        }


      />

    );


  }







  // Chặn truy cập trực tiếp

  if (
    getLockedPages().includes(currentPage)
  ) {


    return (

      <Grade8HomePage


        studentInformation={
          studentInformation
        }


        onOpenPage={
          setCurrentPage
        }


        onSignedOut={
          resetSession
        }


      />

    );

  }







  const ActivePage =
    pageComponents[currentPage];






  if (!ActivePage) {


    return (

      <Grade8HomePage


        studentInformation={
          studentInformation
        }


        onOpenPage={
          setCurrentPage
        }


        onSignedOut={
          resetSession
        }


      />

    );


  }







  return (

    <ActivePage


      studentInformation={
        studentInformation
      }


      onBack={()=>{

        setCurrentPage(
          "home"
        );

      }}


    />

  );

}