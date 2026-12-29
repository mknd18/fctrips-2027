import Image from "next/image";
//import { useRouter } from "next/router";
// import Breadcrum from "@/components/Breadcrum";

interface IPageHeader {
  heading: string | null;
  breadcrumb?: boolean;
  size?: string;
  align?: string;
}

export default function PageHeader({
  heading,
  //   breadcrumb = false,
  size = "default",
  align = "left",
}: IPageHeader) {
  //const router = useRouter();
  //const breadcrumArray = router.asPath.split('/');

  return (
    <section className={`page-header ${size !== "default" ? size : ""}`}>
      <Image
        src={"/images/bg-jambo.jpg"}
        alt={heading ? heading : "FCTRIPS"}
        layout="fill"
        objectFit="cover"
      />
      <div className="absolute bottom-2 w-full">
        <div className="w-full p-4">
          {heading && (
            <div
              className={`text-4xl font-extrabold drop-shadow-md text-neutral-100 text-${align}`}
            >
              {heading}
            </div>
          )}
          {/* {breadcrumb && <Breadcrum />} */}
        </div>
      </div>
    </section>
  );
}
