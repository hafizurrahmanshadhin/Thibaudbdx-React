import Contact from "@/components/dashboard/Contact";
import ActivityPage from "@/components/dashboard/Contact/Activity/ActivityPage";
import AddContactPage from "@/components/dashboard/Contact/AddContact/AddContactPage";
import CustomerDetailsPage from "@/components/dashboard/Contact/CustomerDetails/CustomerDetailsPage";
import DocsPage from "@/components/dashboard/Contact/Docs/DocsPage";
import CreateMeetingPage from "@/components/dashboard/Contact/Meeting/CreateMeetingPage";
import {
  MeetingLayout,
  MeetingPage,
} from "@/components/dashboard/Contact/Meeting/MeetingPage";
import MeetingsDetails from "@/components/dashboard/Contact/Meeting/MeetingsDetails";
import {
  VoiceDetailsLayout,
  VoicePage,
} from "@/components/dashboard/Contact/Voice/VoicesPage";
import CreateVoicePage from "@/components/dashboard/Contact/Voice/CreateVoicePage";
import VoiceDetails from "@/components/dashboard/Contact/Voice/VoiceDetails";
import SalesPage from "@/components/dashboard/Contact/Sales/SalesPage";
import CreateTask from "@/components/dashboard/Contact/Task/CreateTask";
import TaskDetails from "@/components/dashboard/Contact/Task/TaskDetails";
import {
  TaskPage,
  TaskPageLayout,
} from "@/components/dashboard/Contact/Task/TaskPage";
import CreateTesting from "@/components/dashboard/Contact/TastingSection/CreateTasting";
import TastingDetails from "@/components/dashboard/Contact/TastingSection/TastingDetails";
import {
  TastingSection,
  TastingSectionLayout,
} from "@/components/dashboard/Contact/TastingSection/TastingSection";
import AddTextNote from "@/components/dashboard/Notes/AddTextNote";
import AddVoiceNote from "@/components/dashboard/Notes/AddVoiceNote";
import {
  NotesPage,
  NotesPageLayout,
} from "@/components/dashboard/Notes/NotesPage";
import { TastingPageForUser } from "@/components/dashboard/Tasting/TastingPageForUser";
import ForgotPassword from "@/components/shared/forgotPassword";
import SignIn from "@/components/shared/signIn";
import SignUp from "@/components/shared/signUp";
import VerifyOTP from "@/components/shared/verifyOTP";
import { ContactLayout, ContactSubLayout } from "@/layout/contact-layout";
import DashboardLayout from "@/layout/layout";
import Home from "@/pages/Home";
import { createBrowserRouter, Outlet } from "react-router";
import PrivateRoute from "./private-route";
import TaskDetailsForUser from "@/components/dashboard/Notes/TaskDetailsForUser";
import VoiceDetailsForUser from "@/components/dashboard/Notes/VoiceDetailsForUser";
import TastingDetailsForUser from "@/components/dashboard/Tasting/TastingDetailsForUser";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PrivateRoute>
        {" "}
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "contact/add-contact",
        element: <AddContactPage />,
      },
      {
        path: "contact/:contact_type",
        element: <ContactLayout />,
        children: [
          {
            path: ":id/customer-details",
            element: <ContactSubLayout />,
            children: [
              {
                index: true,
                element: <CustomerDetailsPage />,
              },
              {
                path: "meeting",
                element: <MeetingLayout />,
                children: [
                  {
                    index: true,
                    element: <MeetingPage />,
                  },
                  {
                    path: "meetings-details/:meetingId",
                    element: <MeetingsDetails />,
                  },
                  {
                    path: "create-meeting",
                    element: <CreateMeetingPage />,
                  },
                ],
              },
              {
                path: "task",
                element: <TaskPageLayout />,
                children: [
                  {
                    index: true,
                    element: <TaskPage />,
                  },
                  {
                    path: "task-details/:taskId",
                    element: <TaskDetails />,
                  },
                  {
                    path: "create-task",
                    element: <CreateTask />,
                  },
                ],
              },
              {
                path: "voice",
                element: <VoiceDetailsLayout />,
                children: [
                  {
                    index: true,
                    element: <VoicePage />,
                  },
                  {
                    path: "voice-details/:notesId",
                    element: <VoiceDetails />,
                  },
                  {
                    path: "create-voice",
                    element: <CreateVoicePage />,
                  },
                ],
              },
              {
                path: "tasting",
                element: <TastingSectionLayout />,
                children: [
                  {
                    index: true,
                    element: <TastingSection />,
                  },
                  {
                    path: "tasting-details/:tastingId",
                    element: <TastingDetails />,
                  },
                  {
                    path: "create-tasting",
                    element: <CreateTesting />,
                  },
                ],
              },
              {
                path: "edit",
                element: <h1>edit details</h1>,
              },
            ],
          },
          {
            path: ":id/activity",
            element: <ActivityPage />,
          },
          {
            path: ":id/docs",
            element: <DocsPage />,
          },
          {
            path: ":id/sales",
            element: <SalesPage />,
          },
        ],
      },
      {
        path: "notes",
        element: <NotesPageLayout />,
        children: [
          {
            index: true,
            element: <NotesPage />,
          },
          {
            path: "notes-details/:notesId",
            element: <TaskDetailsForUser />,
          },
          {
            path: "voice-details/:voiceId",
            element: <VoiceDetailsForUser />,
          },
          {
            path: "add-text-note",
            element: <AddTextNote />,
          },
          {
            path: "add-voice-note",
            element: <AddVoiceNote />,
          },
        ],
      },
      {
        path: "tasting",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <TastingPageForUser />,
          },
          {
            path: "tasting-details/:tastingId",
            element: <TastingDetailsForUser />,
          },
        ],
      },
      // {
      //   path: "notes",
      //   element: <NotesPageLayout />,
      //   children: [
      //     {
      //       index: true,
      //       element: <NotesPage />,
      //     },
      //     {
      //       path: "add-text-note",
      //       element: <AddTextNote />,
      //     },
      //     {
      //       path: "add-voice-note",
      //       element: <AddVoiceNote />,
      //     },
      //   ],
      // },
      // {
      //   path: "tasting",
      //   element: <Outlet />,
      //   children: [
      //     {
      //       index: true,
      //       element: <TastingPage />,
      //     },
      //   ],
      // },
      {
        path: "docs",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <DocsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "sign-in",
    element: <SignIn />,
  },
  {
    path: "sign-up",
    element: <SignUp />,
  },
  {
    path: "otp-verify",
    element: <VerifyOTP />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
]);
