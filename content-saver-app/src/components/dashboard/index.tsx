"use client";
import ContentPreview from "./ContentPreview";
import { useEffect } from "react";
import { fetchCategories } from "@/store/slices/metadataSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectIsLoading } from "@/store";
import Loader from "@/components/shared/Loader";
import { fetchContents } from "@/store/slices/contentSlice";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectIsLoading);

  useEffect(() => {
    dispatch(fetchCategories()).unwrap();
    dispatch(fetchContents({}));
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      <div className="col-span-full mt-5 gap-y-5">
        <ContentPreview />
      </div>
    </>
  );
}
