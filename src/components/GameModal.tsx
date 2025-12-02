import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameTitle: string;
  serverIp: string;
  comingSoon?: boolean;
}

const GameModal = ({ isOpen, onClose, gameTitle, serverIp, comingSoon = false }: GameModalProps) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(serverIp);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Server IP copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-background via-background/95 to-primary/5 border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Play Now
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{gameTitle}</h3>
            <p className="text-sm text-muted-foreground">
              {comingSoon ? "This game mode is launching soon!" : "Copy the server IP below and connect to start playing"}
            </p>
          </div>

          {comingSoon ? (
            <div className="py-12 text-center space-y-4">
              <div className="text-6xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                Coming Soon
              </div>
              <p className="text-muted-foreground max-w-sm mx-auto">
                We're working hard to bring you this exciting game mode. Stay tuned for updates!
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  Server IP
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground font-mono text-sm">
                    {serverIp}
                  </div>
                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    size="icon"
                    className="h-auto px-4 border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border/50">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
                  How to Connect
                </h4>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-semibold">1</span>
                    <span>Launch Minecraft Java or Bedrock Edition</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-semibold">2</span>
                    <span>Navigate to <strong className="text-foreground">Multiplayer</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-semibold">3</span>
                    <span>Click <strong className="text-foreground">Add Server</strong> or <strong className="text-foreground">Direct Connect</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-semibold">4</span>
                    <span>Paste the server IP from above</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-semibold">5</span>
                    <span>Click <strong className="text-foreground">Join Server</strong> and start playing!</span>
                  </li>
                </ol>
              </div>
            </>
          )}

          <div className="pt-4">
            <Button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GameModal;
