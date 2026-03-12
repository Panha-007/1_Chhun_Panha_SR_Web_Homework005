
import SidbarComponent from "@/components/SidbarComponent";
import CardComponent from "@/components/CardComponent";
import NavBarComponent from "@/components/NavBarComponent";
export default function Home() {
  return (
    <div className="bg-black">
      <NavBarComponent />
        <div className="flex">
          <SidbarComponent />
          <CardComponent />
        </div>
    </div>
  );
}
