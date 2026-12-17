
import { Outlet } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import SideBar from "../components/SideBar";
import Header from "../components/Header";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header/>
      <SideBar />

      <main className="ml-64 h-screen overflow-y-auto  pb-8">
        <Outlet />
      </main>

    </div>
  );
}