<?php

namespace App\Console\Commands;

use App\Models\Order;
use App\Models\PaymentAttempt;
use App\Services\ReconciliationService;
use Illuminate\Console\Command;

class ExpireOrders extends Command
{
    protected $signature = 'orders:expire {--limit=100} {--skip-provider-query : Process only unpaid orders without unresolved payment evidence}';

    protected $description = 'Expire due unpaid orders; preserve stock for uncertain payment';

    public function handle(ReconciliationService $reconciliation): int
    {
        $deadline = microtime(true) + 45;
        $count = 0;
        $skipProviderQuery = (bool) $this->option('skip-provider-query');
        $query = Order::where('lifecycle', 'open')
            ->where('expires_at', '<=', now()->format('Y-m-d H:i:s.u'));
        if ($skipProviderQuery) {
            $query->where('payment_status', 'unpaid')
                ->whereDoesntHave('attempts', fn ($attempts) => $attempts->whereIn('status', PaymentAttempt::RESERVATION_BLOCKING_STATUSES))
                ->whereDoesntHave('reconciliationCases', fn ($cases) => $cases->where('status', 'open'));
        } else {
            $query->whereIn('payment_status', ['unpaid', 'pending']);
        }
        $orders = $query->orderBy('id')->limit(max(1, min(500, (int) $this->option('limit'))))->get();
        foreach ($orders as $order) {
            if (microtime(true) >= $deadline) {
                break;
            }
            $reconciliation->close($order, skipProviderQuery: $skipProviderQuery);
            $count++;
        }
        $this->info('Reviewed '.$count.' due orders. Unknown payments retain reservations.');

        return self::SUCCESS;
    }
}
