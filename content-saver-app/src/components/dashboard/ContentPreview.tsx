"use client";
import Card from "../shared/card";
import { signOut } from "next-auth/react";

export default function ContentPreview(props) {
  return (
    <Card>
           <div className="w-full">
          <div className="flex justify-between items-center">
            <h1 className="text-xl sm:text-2xl sm:font-medium md:font-bold">
              Content Saver
            </h1>
            <div className="flex gap-2 sm:gap-4">
              <button
                // onClick={() => setShowModal(true)}
                className="h-min bg-blue-400 text-white px-3 sm:px-6 py-2 rounded-lg text-sm hidden sm:flex"
              >
                Add content
              </button>
              <button
                onClick={() => signOut()}
                className="text-gray-600 hover:text-gray-900 bg-gray-100 w-8 h-8 flex items-center justify-center rounded-full self-center"
              >
             <svg className="w-5 h-5" width="64px" height="64px" viewBox="-2.6 -2.6 25.20 25.20" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000" transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.12"></g><g id="SVGRepo_iconCarrier"> <title>profile [#1335]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke-width="0.0002" fill="none" fill-rule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-420.000000, -2159.000000)" fill="#000000"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M374,2009 C371.794,2009 370,2007.206 370,2005 C370,2002.794 371.794,2001 374,2001 C376.206,2001 378,2002.794 378,2005 C378,2007.206 376.206,2009 374,2009 M377.758,2009.673 C379.124,2008.574 380,2006.89 380,2005 C380,2001.686 377.314,1999 374,1999 C370.686,1999 368,2001.686 368,2005 C368,2006.89 368.876,2008.574 370.242,2009.673 C366.583,2011.048 364,2014.445 364,2019 L366,2019 C366,2014 369.589,2011 374,2011 C378.411,2011 382,2014 382,2019 L384,2019 C384,2014.445 381.417,2011.048 377.758,2009.673" id="profile-[#1335]"> </path> </g> </g> </g> </g></svg> </button>
            </div>
          </div>
        </div>
        <hr className="mt-3 opacity-50"/>
    </Card>
  );
}
