import BasicModal from "@/components/ui/modal";
import { BentoItem } from "@/components/ui/bento-item";
import voteM1 from "@/assets/vote-m1.png";
import voteM2 from "@/assets/vote-m2.png";
import voteM3 from "@/assets/vote-m3.png";
import voteM4 from "@/assets/vote-m4.png";

interface VoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoteModal = ({ isOpen, onClose }: VoteModalProps) => {
  const voteCards = [
    {
      image: voteM1,
      link: "https://best-minecraft-servers.co/server-glitched-realms.28649/vote",
    },
    {
      image: voteM2,
      link: "https://findmcserver.com/server/gLO6qQfS4v?vote=true",
    },
    {
      image: voteM3,
      link: "https://minecraftservers.org/vote/673479",
    },
    {
      image: voteM4,
      link: "https://minecraft-server-list.com/server/511514/vote/",
    },
  ];

  return (
    <BasicModal
      isOpen={isOpen}
      onClose={onClose}
      title="Vote for Our Server"
      size="lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
        {voteCards.map((card, index) => (
          <a
            key={index}
            href={card.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <BentoItem className="rounded-lg overflow-hidden bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer">
              <img
                src={card.image}
                alt={`Vote option ${index + 1}`}
                className="w-full h-auto"
              />
            </BentoItem>
          </a>
        ))}
      </div>
    </BasicModal>
  );
};

export default VoteModal;
