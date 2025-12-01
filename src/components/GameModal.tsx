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
}

const GameModal = ({ isOpen, onClose, gameTitle, serverIp }: GameModalProps) => {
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
              Copy the server IP below and connect to start playing
            </p>
          </div>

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

          <div className="pt-2">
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
