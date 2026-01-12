import React, { useState } from "react";
import Space from "components/Spaces/Space";
import { useGetUserWorkSpacesQuery } from "features/api/workspaceApi";
import { useAccountContext } from "context/AccountContext";
import NewSpace from "components/Modals/NewSpace";
import Loader from "components/Loader/Loader";
import Sidebar from "../Page/Header";

export default function Spaces() {
  const [showSpaceModal, setOpenNewSpaceModal] = useState<boolean | undefined>(undefined);
  const { user } = useAccountContext();

  const { data, isLoading } = useGetUserWorkSpacesQuery({
    userId: user.userId,
    user_email: user.email,
  });

  // unpack response
  const spaces = data?.spaces || [];
  const count = data?.count || 0;

  return (
    <Sidebar>
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* Create Space card */}
        <div
          onClick={() => setOpenNewSpaceModal(true)}
          className="flex flex-col justify-center items-center p-6 border rounded-lg cursor-pointer hover:bg-regular-fade bg-white shadow"
        >
          <span className="text-4xl text-custom-blue font-bold">+</span>
          <p className="mt-2 font-semibold text-custom-blue">Create Space</p>
        </div>

        {/* Loader */}
        {isLoading && <Loader />}

        {/* No spaces */}
        {!isLoading && count === 0 && (
          <h1 className="text-center text-custom-gray font-bold col-span-full">
            No workspaces available
          </h1>
        )}

        {/* Spaces list */}
        {!isLoading && spaces.map((space: any) => (
          <Space key={space._id} {...space} />
        ))}

        {/* Modal */}
        <NewSpace
          show={showSpaceModal}
          setOpenNewSpaceModal={setOpenNewSpaceModal}
        />
      </div>
    </Sidebar>
  );
}
