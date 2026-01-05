import { Button } from '@/components/ui/button'

import { useEffect, useState } from 'react'
import { StatsCard } from './StatsCard'
import { Loader } from './Loader'
import { Leaf, Users, Recycle, Award, ArrowRight, CheckCircle } from "lucide-react"

interface LiveStats {
  totalWasteVerified: number
  usersOnboarded: number
  plasticSaved: number
  co2Reduced: number
}

export default function Hero() {
  const [stats, setStats] = useState<LiveStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
   
    const fetchStats = async () => {
      try {
      
        setStats({
          totalWasteVerified: 45280,
          usersOnboarded: 8940,
          plasticSaved: 12500,
          co2Reduced: 3200,
        })
      } catch (error) {
        console.error("[v0] Failed to fetch stats:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStats()
  }, [])





  return (
    <div className='min-h-screen bg-background'>
        <section className='relative overflow-hidden bg-emerald-50 from-primary/5 via-background to-accent/5'>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              <span>Building a Cleaner Tomorrow</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Turn Your Waste into Rewards with <span className="text-primary">Green Points</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Join thousands of citizens making a difference. Segregate waste correctly, get verified by collectors, and
              earn rewards that matter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button>
              Join as Citizen
              <ArrowRight/>
              </Button>
              <Button variant={'ghost'} 
              className='bg-bg-emerald-50 border'>
                Login as Collector
              </Button>
             
              
            </div>
          </div>
        </div>

        </section>

              <section className="py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Impact So Far</h2>
            <p className="text-muted-foreground text-lg">Real-time data from our community</p>
          </div>

          {isLoading ? (
            <Loader text="Loading live stats..." />
          ) : stats ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                icon={<Recycle className="w-full h-full" />}
                label="Waste Verified"
                value={`${(stats.totalWasteVerified / 1000).toFixed(1)}k`}
                subtitle="kg segregated correctly"
                variant="primary"
              />
              <StatsCard
                icon={<Users className="w-full h-full" />}
                label="Active Users"
                value={stats.usersOnboarded.toLocaleString()}
                subtitle="citizens & collectors"
                variant="accent"
              />
              <StatsCard
                icon={<Leaf className="w-full h-full" />}
                label="Plastic Saved"
                value={`${(stats.plasticSaved / 1000).toFixed(1)}k`}
                subtitle="kg from landfills"
                variant="primary"
              />
              <StatsCard
                icon={<Award className="w-full h-full" />}
                label="CO₂ Reduced"
                value={`${(stats.co2Reduced / 1000).toFixed(1)}k`}
                subtitle="kg carbon offset"
                variant="accent"
              />
            </div>
          ) : null}
        </div>
      </section>


       {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Three simple steps to start earning rewards</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Segregate Your Waste</h3>
              <p className="text-muted-foreground leading-relaxed">
                Separate waste into wet, dry, and recyclable categories. Scan the QR code on your bin to get started.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Get Verified</h3>
              <p className="text-muted-foreground leading-relaxed">
                Upload a photo of your segregated waste. Our verified collectors will review and approve your
                submission.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Earn & Redeem</h3>
              <p className="text-muted-foreground leading-relaxed">
                Collect Green Points for every verified submission. Redeem for bill payments, coupons, and more rewards.
              </p>
            </div>
          </div>
        </div>
      </section>


       <section className="py-16 sm:py-24  bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Join Waste-to-Wallet?</h2>
            <p className="text-muted-foreground text-lg">Making sustainable living rewarding for everyone</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Earn Real Rewards",
                description: "Convert your Green Points to bill payments, shopping vouchers, and local offers.",
              },
              {
                title: "Environmental Impact",
                description: "Contribute to reducing landfill waste and promoting sustainable waste management.",
              },
              {
                title: "Community Recognition",
                description: "Get badges and recognition for being a responsible citizen in your locality.",
              },
              {
                title: "Easy to Use",
                description: "Simple QR scanning and photo upload. Works on any smartphone, even on 3G networks.",
              },
              {
                title: "Transparent System",
                description:
                  "Track every submission, see verification status, and monitor your Green Points in real-time.",
              },
              {
                title: "Government Backed",
                description: "Official civic-tech initiative supported by municipal corporations for cleaner cities.",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Ready to Make a Difference?</h2>
          <p className="text-lg mb-8 opacity-90 text-pretty leading-relaxed">
            Join thousands of citizens already earning rewards for responsible waste management.
          </p>
       <Button
       className='bg-green-900'
       size={'lg'}

       
       >
        

        Get Started Today

       </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="font-bold text-foreground">Waste-to-Wallet</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; 2025 Waste-to-Wallet. A civic-tech initiative for cleaner cities.
            </p>
          </div>
        </div>
      </footer>
       

      
    </div>
  )
}
