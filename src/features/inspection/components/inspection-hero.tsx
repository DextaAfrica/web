import { PageHero } from "@/components/layout/page-hero";
import { buttonVariants } from "@/components/ui";

export function InspectionHero() {
  return (
    <PageHero
      eyebrow="Book an Inspection"
      title={
        <>
          See the Property
          <br />
          for Yourself.
        </>
      }
      description="A property visit gives you the opportunity to experience the location, explore the development and get your questions answered by the Dexta Africa team."
      action={
        <a
          href="#inspection-form"
          className={buttonVariants({
            variant: "primary",
            size: "md",
            className: "w-full sm:w-auto",
          })}
        >
          Request an Inspection
        </a>
      }
    />
  );
}
