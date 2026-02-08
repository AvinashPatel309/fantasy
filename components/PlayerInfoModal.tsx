import { X, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';

interface PlayerInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PlayerInfoModal({ isOpen, onClose }: PlayerInfoModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Player Information</DialogTitle>
          <DialogDescription>
            Player information including stats, performance metrics, and recent form
          </DialogDescription>
        </DialogHeader>
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 text-white px-4 py-4 flex items-center justify-between rounded-t-3xl z-10">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-lg">Player Info</h2>
          <div className="w-8"></div>
        </div>

        {/* Player Details */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h3 className="text-2xl mb-1">Tammy Beaumont</h3>
              <p className="text-muted-foreground mb-4">wicket keeper</p>
              
              <div className="space-y-2 text-sm">
                <p>Right Hand Bat</p>
                <p className="text-muted-foreground leading-relaxed">
                  (England Women, Lightning, Welsh Fire (Women), Sydney Women, Amazons Women, The Blaze Women, England A Women, Melbourne Women)
                </p>
              </div>
            </div>
            
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1659081424412-a71e344a1144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwd29tYW4lMjBhdGhsZXRlfGVufDF8fHx8MTc1OTgyMjc4Nnww&ixlib=rb-4.1.0&q=80&w=200"
              alt="Tammy Beaumont"
              className="w-20 h-20 rounded-lg object-cover"
            />
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-1">Matches</p>
              <p className="text-3xl">1</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-1">Points</p>
              <p className="text-3xl">28</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-1">Credits</p>
              <p className="text-3xl">8.5</p>
            </div>
          </div>

          {/* Match wise Fantasy Stats */}
          <div>
            <h4 className="text-lg mb-4">Match wise Fantasy Stats</h4>
            
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-white rounded-lg text-sm">ENG-W</span>
                  <span className="text-muted-foreground">/</span>
                  <span className="px-3 py-1 bg-white rounded-lg text-sm">SA-W</span>
                </div>
                <button className="flex items-center gap-2 text-sm text-muted-foreground">
                  03 Oct, 2025
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-1">Points</p>
                  <p className="text-2xl">28.00</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-1">Selected By</p>
                  <p className="text-2xl">70.11%</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-1">Credits</p>
                  <p className="text-2xl">8.5</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add to Team Button */}
        <div className="sticky bottom-0 p-4 bg-white border-t">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl transition-colors">
            ADD TO TEAM
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}