import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AddNewEmployee from "./pages/AddNewEmployee.jsx";
import AddNewGuardian from "./pages/AddNewGuardian.jsx";
import AddNewStudent from "./pages/AddNewStudent.jsx";
import AddNewTeacher from "./pages/AddNewTeacher.jsx";
import AssignRolePlan from "./pages/AssignRolePlan.jsx";
import BooksList from "./pages/BooksList.jsx";
import Certificate from "./pages/Certificate.jsx";
import ClassList from "./pages/ClassList.jsx";
import ClassRoomList from "./pages/ClassRoomList.jsx";
import Currencies from "./pages/Currencies.jsx";
import Department from "./pages/Department.jsx";
import Designation from "./pages/Designation.jsx";
import EditGuardian from "./pages/EditGuardian.jsx";
import EditStudent from "./pages/EditStudent.jsx";
import EditTeacher from "./pages/EditTeacher.jsx";
import EmployeeAttendance from "./pages/EmployeeAttendance.jsx";
import EmployeeDetails from "./pages/EmployeeDetails.jsx";
import EmployeeList from "./pages/EmployeeList.jsx";
import Event from "./pages/Event.jsx";
import ExamResult from "./pages/ExamResult.jsx";
import ExamSchedule from "./pages/ExamSchedule.jsx";
import Exam from "./pages/Exam.jsx";
import ExpenseHead from "./pages/ExpenseHead.jsx";
import ExpenseList from "./pages/ExpenseList.jsx";
import FeesCollect from "./pages/FeesCollect.jsx";
import FeesDiscount from "./pages/FeesDiscount.jsx";
import FeesGroup from "./pages/FeesGroup.jsx";
import FeesType from "./pages/FeesType.jsx";
import General from "./pages/General.jsx";
import GuardianDetails from "./pages/GuardianDetails.jsx";
import GuardianList from "./pages/GuardianList.jsx";
import IncomeHead from "./pages/IncomeHead.jsx";
import IncomeList from "./pages/IncomeList.jsx";
import Index2 from "./pages/Index2.jsx";
import Index3 from "./pages/Index3.jsx";
import Index4 from "./pages/Index4.jsx";
import Index5 from "./pages/Index5.jsx";
import Index6 from "./pages/Index6.jsx";
import Index from "./pages/Index.jsx";
import IssueReturn from "./pages/IssueReturn.jsx";
import Languages from "./pages/Languages.jsx";
import LeaveRequest from "./pages/LeaveRequest.jsx";
import LeaveTypes from "./pages/LeaveTypes.jsx";
import Login from "./pages/Login.jsx";
import MemberDetails from "./pages/MemberDetails.jsx";
import MembersList from "./pages/MembersList.jsx";
import Message from "./pages/Message.jsx";
import NoticeBoard from "./pages/NoticeBoard.jsx";
import NotificationAlert from "./pages/NotificationAlert.jsx";
import Notification from "./pages/Notification.jsx";
import Payroll from "./pages/Payroll.jsx";
import Register from "./pages/Register.jsx";
import RoleAccess from "./pages/RoleAccess.jsx";
import SectionList from "./pages/SectionList.jsx";
import StudentAttendance from "./pages/StudentAttendance.jsx";
import StudentCategory from "./pages/StudentCategory.jsx";
import StudentDetails from "./pages/StudentDetails.jsx";
import StudentList from "./pages/StudentList.jsx";
import SubjectList from "./pages/SubjectList.jsx";
import SubscriptionPlan from "./pages/SubscriptionPlan.jsx";
import SuspendedStudent from "./pages/SuspendedStudent.jsx";
import TeacherAttendance from "./pages/TeacherAttendance.jsx";
import TeacherDetails from "./pages/TeacherDetails.jsx";
import TeacherList from "./pages/TeacherList.jsx";
import TeacherTimetable from "./pages/TeacherTimetable.jsx";
import Transaction from "./pages/Transaction.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/add-new-employee" element={<AddNewEmployee />} />
      <Route path="/add-new-employee.html" element={<AddNewEmployee />} />
      <Route path="/add-new-guardian" element={<AddNewGuardian />} />
      <Route path="/add-new-guardian.html" element={<AddNewGuardian />} />
      <Route path="/add-new-student" element={<AddNewStudent />} />
      <Route path="/add-new-student.html" element={<AddNewStudent />} />
      <Route path="/add-new-teacher" element={<AddNewTeacher />} />
      <Route path="/add-new-teacher.html" element={<AddNewTeacher />} />
      <Route path="/assign-role-plan" element={<AssignRolePlan />} />
      <Route path="/assign-role-plan.html" element={<AssignRolePlan />} />
      <Route path="/books-list" element={<BooksList />} />
      <Route path="/books-list.html" element={<BooksList />} />
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/certificate.html" element={<Certificate />} />
      <Route path="/class-list" element={<ClassList />} />
      <Route path="/class-list.html" element={<ClassList />} />
      <Route path="/class-room-list" element={<ClassRoomList />} />
      <Route path="/class-room-list.html" element={<ClassRoomList />} />
      <Route path="/currencies" element={<Currencies />} />
      <Route path="/currencies.html" element={<Currencies />} />
      <Route path="/department" element={<Department />} />
      <Route path="/department.html" element={<Department />} />
      <Route path="/designation" element={<Designation />} />
      <Route path="/designation.html" element={<Designation />} />
      <Route path="/edit-guardian" element={<EditGuardian />} />
      <Route path="/edit-guardian.html" element={<EditGuardian />} />
      <Route path="/edit-student" element={<EditStudent />} />
      <Route path="/edit-student.html" element={<EditStudent />} />
      <Route path="/edit-teacher" element={<EditTeacher />} />
      <Route path="/edit-teacher.html" element={<EditTeacher />} />
      <Route path="/employee-attendance" element={<EmployeeAttendance />} />
      <Route path="/employee-attendance.html" element={<EmployeeAttendance />} />
      <Route path="/employee-details" element={<EmployeeDetails />} />
      <Route path="/employee-details.html" element={<EmployeeDetails />} />
      <Route path="/employee-list" element={<EmployeeList />} />
      <Route path="/employee-list.html" element={<EmployeeList />} />
      <Route path="/event" element={<Event />} />
      <Route path="/event.html" element={<Event />} />
      <Route path="/exam-result" element={<ExamResult />} />
      <Route path="/exam-result.html" element={<ExamResult />} />
      <Route path="/exam-schedule" element={<ExamSchedule />} />
      <Route path="/exam-schedule.html" element={<ExamSchedule />} />
      <Route path="/exam" element={<Exam />} />
      <Route path="/exam.html" element={<Exam />} />
      <Route path="/expense-head" element={<ExpenseHead />} />
      <Route path="/expense-head.html" element={<ExpenseHead />} />
      <Route path="/expense-list" element={<ExpenseList />} />
      <Route path="/expense-list.html" element={<ExpenseList />} />
      <Route path="/fees-collect" element={<FeesCollect />} />
      <Route path="/fees-collect.html" element={<FeesCollect />} />
      <Route path="/fees-discount" element={<FeesDiscount />} />
      <Route path="/fees-discount.html" element={<FeesDiscount />} />
      <Route path="/fees-group" element={<FeesGroup />} />
      <Route path="/fees-group.html" element={<FeesGroup />} />
      <Route path="/fees-type" element={<FeesType />} />
      <Route path="/fees-type.html" element={<FeesType />} />
      <Route path="/general" element={<General />} />
      <Route path="/general.html" element={<General />} />
      <Route path="/guardian-details" element={<GuardianDetails />} />
      <Route path="/guardian-details.html" element={<GuardianDetails />} />
      <Route path="/guardian-list" element={<GuardianList />} />
      <Route path="/guardian-list.html" element={<GuardianList />} />
      <Route path="/income-head" element={<IncomeHead />} />
      <Route path="/income-head.html" element={<IncomeHead />} />
      <Route path="/income-list" element={<IncomeList />} />
      <Route path="/income-list.html" element={<IncomeList />} />
      <Route path="/index-2" element={<Index2 />} />
      <Route path="/index-2.html" element={<Index2 />} />
      <Route path="/index-3" element={<Index3 />} />
      <Route path="/index-3.html" element={<Index3 />} />
      <Route path="/index-4" element={<Index4 />} />
      <Route path="/index-4.html" element={<Index4 />} />
      <Route path="/index-5" element={<Index5 />} />
      <Route path="/index-5.html" element={<Index5 />} />
      <Route path="/index-6" element={<Index6 />} />
      <Route path="/index-6.html" element={<Index6 />} />
      <Route path="/" element={<Index />} />
      <Route path="/index.html" element={<Index />} />
      <Route path="/issue-return" element={<IssueReturn />} />
      <Route path="/issue-return.html" element={<IssueReturn />} />
      <Route path="/languages" element={<Languages />} />
      <Route path="/languages.html" element={<Languages />} />
      <Route path="/leave-request" element={<LeaveRequest />} />
      <Route path="/leave-request.html" element={<LeaveRequest />} />
      <Route path="/leave-types" element={<LeaveTypes />} />
      <Route path="/leave-types.html" element={<LeaveTypes />} />
      <Route path="/login" element={<Login />} />
      <Route path="/login.html" element={<Login />} />
      <Route path="/member-details" element={<MemberDetails />} />
      <Route path="/member-details.html" element={<MemberDetails />} />
      <Route path="/members-list" element={<MembersList />} />
      <Route path="/members-list.html" element={<MembersList />} />
      <Route path="/message" element={<Message />} />
      <Route path="/message.html" element={<Message />} />
      <Route path="/notice-board" element={<NoticeBoard />} />
      <Route path="/notice-board.html" element={<NoticeBoard />} />
      <Route path="/notification-alert" element={<NotificationAlert />} />
      <Route path="/notification-alert.html" element={<NotificationAlert />} />
      <Route path="/notification" element={<Notification />} />
      <Route path="/notification.html" element={<Notification />} />
      <Route path="/payroll" element={<Payroll />} />
      <Route path="/payroll.html" element={<Payroll />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register.html" element={<Register />} />
      <Route path="/role-access" element={<RoleAccess />} />
      <Route path="/role-access.html" element={<RoleAccess />} />
      <Route path="/section-list" element={<SectionList />} />
      <Route path="/section-list.html" element={<SectionList />} />
      <Route path="/student-attendance" element={<StudentAttendance />} />
      <Route path="/student-attendance.html" element={<StudentAttendance />} />
      <Route path="/student-category" element={<StudentCategory />} />
      <Route path="/student-category.html" element={<StudentCategory />} />
      <Route path="/student-details" element={<StudentDetails />} />
      <Route path="/student-details.html" element={<StudentDetails />} />
      <Route path="/student-list" element={<StudentList />} />
      <Route path="/student-list.html" element={<StudentList />} />
      <Route path="/subject-list" element={<SubjectList />} />
      <Route path="/subject-list.html" element={<SubjectList />} />
      <Route path="/subscription-plan" element={<SubscriptionPlan />} />
      <Route path="/subscription-plan.html" element={<SubscriptionPlan />} />
      <Route path="/suspended-student" element={<SuspendedStudent />} />
      <Route path="/suspended-student.html" element={<SuspendedStudent />} />
      <Route path="/teacher-attendance" element={<TeacherAttendance />} />
      <Route path="/teacher-attendance.html" element={<TeacherAttendance />} />
      <Route path="/teacher-details" element={<TeacherDetails />} />
      <Route path="/teacher-details.html" element={<TeacherDetails />} />
      <Route path="/teacher-list" element={<TeacherList />} />
      <Route path="/teacher-list.html" element={<TeacherList />} />
      <Route path="/teacher-timetable" element={<TeacherTimetable />} />
      <Route path="/teacher-timetable.html" element={<TeacherTimetable />} />
      <Route path="/transaction" element={<Transaction />} />
      <Route path="/transaction.html" element={<Transaction />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
