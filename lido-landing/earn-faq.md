---
categories:
  - name: About Lido Earn
    q&a:
      - id: what-is-lido-earn-and-who-runs-it
        question: "What is Lido Earn, and who runs it?"
        answer: |-
          Lido Earn is a set of vaults designed to provide simplified access to onchain reward opportunities across Ethereum. Instead of manually selecting strategies or interacting with multiple protocols, users deposit assets into a vault that allocates capital across curated strategies on their behalf. Lido Earn includes two vaults: EarnETH for ETH-denominated assets and EarnUSD for USD-denominated stablecoins.

          [Mellow](https://mellow.finance/) is appointed to provide curation services for both vaults, overseeing strategy execution, risk management, and overall vault performance. The vaults rely on third-party infrastructure provided by Mellow.
      - id: what-is-lido-earns-earneth-vault
        question: "What is Lido Earn's EarnETH vault?"
        answer: |-
          EarnETH is an ETH growth vault allocating ETH and stETH across vetted DeFi protocols, designed for capital efficiency. It accepts ETH, WETH, stETH and wstETH, and depositors receive earnETH, a vault share token representing their portion of the vault. EarnETH consists of two subvaults, each specializing in its own strategy, both curated by Mellow.
      - id: what-is-lido-earns-earnusd-vault
        question: "What is Lido Earn's EarnUSD vault?"
        answer: |-
          EarnUSD provides access to USD-denominated reward strategies built around transparent asset selection, risk controls and reporting. It accepts USDC, USDT and USDe, and depositors receive earnUSD, a vault share token representing their portion of the vault. EarnUSD consists of two subvaults, both curated by Mellow.
      - id: how-is-lido-earn-different-from-staking-eth-with-lido
        question: "How is Lido Earn different from staking ETH with Lido?"
        answer: |-
          Staking ETH with Lido gives you stETH. The Lido protocol stakes your ETH with validators, and your stETH balance updates daily to reflect earned staking rewards.

          Lido Earn is a separate product. Its vaults allocate deposits across curated DeFi strategies, such as lending and liquidity provision, and EarnETH also accepts stETH and wstETH as deposits. Rewards come from those strategies. Your earnETH or earnUSD balance stays the same, while the value of each token changes with the vault's performance. DeFi strategies carry risks beyond plain staking, so read the [risk disclosures](/earn/risk-disclosures) before depositing.
      - id: what-do-i-need-to-do-after-i-deposit
        question: "What do I need to do after I deposit?"
        answer: |-
          Lido Earn vaults allocate capital across integrated protocols and strategies automatically, removing the need for users to manage individual positions. Rewards are automatically compounded into the vault, without requiring manual action. You decide when to deposit and when to withdraw. Vault performance changes with market conditions, so it is worth monitoring your position.
  - name: Rewards and fees
    q&a:
      - id: where-do-the-rewards-come-from
        question: "Where do the rewards come from?"
        answer: |-
          From the DeFi strategies each vault runs. EarnETH strategies are mostly based on lending, recursive staking and restaking, delta-neutral strategies and arbitrage, across established DeFi protocols such as Aave, Uniswap and Morpho. EarnUSD strategies include lending, rehypothecation, delta-neutral strategies and arbitrage, and allocations may include onchain lending markets, real-world asset integrations and structured positions. Allocations change as markets and opportunities evolve. Each vault's current allocations are shown on the Strategy tab of its vault page.

          Vault allocations, strategies, and performance metrics are publicly visible through dashboards and reporting.
      - id: what-yield-does-earneth-pay
        question: "What yield does EarnETH pay?"
        answer: |-
          EarnETH's APY comes from continuous reward generation across the underlying apps and protocols, so it changes with market conditions. The [EarnETH vault page](https://stake.lido.fi/earn/eth/deposit) shows an estimated APY as a 14-day average, and the [Lido Earn Vaults dashboard](https://dune.com/lido/lido-earn-vaults) tracks its history. From the vault's first deposit on 5 March 2026 to 1 December 2026, the value of earnETH grew at an annualized rate of 3.39% in ETH, after fees.

          APY figures are estimates, not guaranteed. Past performance does not guarantee future results.
      - id: what-yield-does-earnusd-pay
        question: "What yield does EarnUSD pay?"
        answer: |-
          EarnUSD's APY comes from continuous reward generation across the underlying apps and protocols, so it changes with market conditions. The [EarnUSD vault page](https://stake.lido.fi/earn/usd/deposit) shows an estimated APY as a 14-day average, and the [Lido Earn Vaults dashboard](https://dune.com/lido/lido-earn-vaults) tracks its history. From the vault's first deposit on 11 March 2026 to 1 December 2026, the value of earnUSD grew at an annualized rate of 6.03%, after fees.

          APY figures are estimates, not guaranteed. Past performance does not guarantee future results.
      - id: how-do-my-rewards-compound
        question: "How do my rewards compound?"
        answer: |-
          Automatically. Accrued rewards, as well as possible additional rewards, are accounted for in the price of the earnETH or earnUSD token, so there is nothing to claim. Rewards are realized when you withdraw.
      - id: what-are-earneth-and-earnusd-tokens
        question: "What are earnETH and earnUSD tokens?"
        answer: |-
          They represent your share of the EarnETH and EarnUSD vaults. Their value reflects the amount you deposited and the vault's performance. You can transfer them between wallets, and earnUSD can also be used in DeFi.
      - id: what-fees-does-lido-earn-charge
        question: "What fees does Lido Earn charge?"
        answer: |-
          Each vault charges two fees: a platform (AUM) fee, pro-rated for the time your tokens stay in the vault, and a performance fee on accrued rewards. As of December 2026, both vaults apply a 0.2% AUM fee and a 15% performance fee. Fees can change, but never above the caps of 0.5% AUM and 20% performance. The 1% AUM and 10% performance fees still quoted in some places applied to the earlier vaults, before the March 2026 upgrade.

          There are no additional fees on deposits or withdrawals. As with any Ethereum transaction, you'll need to pay a network gas fee.
      - id: how-are-the-fees-taken
        question: "How are the fees taken?"
        answer: |-
          Through the token price. Your earnETH or earnUSD token balance does not decrease to pay fees. The AUM fee is built into the token price, and the performance fee is deducted from gains before those gains are reflected in the token price.
  - name: Deposits
    q&a:
      - id: which-assets-can-i-deposit
        question: "Which assets can I deposit?"
        answer: |-
          EarnETH accepts ETH, WETH, stETH and wstETH. EarnUSD accepts USDC, USDT and USDe. Deposits issue earnETH or earnUSD directly to your wallet, except USDe deposits, which go through a pending step first.
      - id: which-stablecoins-does-earnusd-accept
        question: "Which stablecoins does EarnUSD accept?"
        answer: |-
          USDC, USDT and USDe. USDC and USDT deposits issue earnUSD directly to your wallet, with no pending state or separate claim step. USDe deposits first appear as pending in the Lido UI. Once your funds enter the vault, earnUSD becomes available to claim, and leaving it unclaimed does not affect rewards accrual.
      - id: how-do-i-deposit
        question: "How do I deposit?"
        answer: |-
          Connect your wallet at [stake.lido.fi/earn](https://stake.lido.fi/earn), choose EarnETH or EarnUSD and deposit a supported asset. You receive earnETH or earnUSD share tokens in return.
  - name: Withdrawals
    q&a:
      - id: how-do-i-withdraw
        question: "How do I withdraw?"
        answer: |-
          In two steps. First, request a withdrawal on the vault page. Then claim your assets once the request has been processed. EarnETH pays out in wstETH. EarnUSD pays out in USDC or USDT. You can have several withdrawal requests at a time.
      - id: how-long-does-a-withdrawal-take
        question: "How long does a withdrawal take?"
        answer: |-
          Withdrawal speed depends on the withdrawal amount and the liquidity available in the buffer. Withdrawals are instant when the buffer can cover your request; larger requests go to the withdrawal queue and are usually settled within 72 hours, though bigger sizes may take longer.

          On EarnUSD, USDC withdrawals can be instant. USDT withdrawals always go through the withdrawal queue.
      - id: why-hasnt-my-withdrawal-arrived-yet
        question: "Why hasn't my withdrawal arrived yet?"
        answer: |-
          Requests the buffer can't cover enter the withdrawal queue, which is usually settled within 72 hours; bigger sizes may take longer. You can check progress in the Withdrawal section of the vault page, then claim once the request has been processed.
      - id: why-do-i-receive-wsteth-usdc-or-usdt-when-i-withdraw
        question: "Why do I receive wstETH, USDC or USDT when I withdraw?"
        answer: |-
          Withdrawals are processed in wstETH for EarnETH, and in USDC or USDT for EarnUSD, because this format allows the vault to reduce the time to claim and complete a withdrawal.
      - id: can-i-cancel-a-withdrawal-request
        question: "Can I cancel a withdrawal request?"
        answer: |-
          No. Once a withdrawal request is created, it can't be cancelled. Until your payout is allocated, your funds keep earning in the vault, so the final amount may be slightly higher or lower than requested.
  - name: Loss protection
    q&a:
      - id: how-are-deposits-protected-is-lido-earn-insured
        question: "How are deposits protected? Is Lido Earn insured?"
        answer: |-
          EarnETH and EarnUSD have two layers of loss protection designed to absorb eligible losses before they affect user deposits: [Firelight](https://docs.firelight.finance/resources/cover-scope) protection and the Lido DAO's loss protection. Firelight absorbs eligible and approved losses first, followed by the Lido DAO's loss protection. Both layers apply to all depositors automatically, with no action needed.

          Neither layer is insurance or a guarantee against losses. Deposits are not protected from any and all loss. Terms and conditions apply.
      - id: what-does-firelights-protection-apply-to
        question: "What does Firelight's protection apply to?"
        answer: |-
          Six defined failure modes: smart contract exploits, oracle failures and governance exploits, plus bad debt, depegs and redemption failures caused by a protocol's own mechanism failing. Normal market risk, such as price moves and liquidations on accurate prices, is excluded.

          An independent Risk Consortium of five security and risk firms approves or rejects each loss assessment. Once approved, the payout runs automatically, and Firelight cannot block, delay or override it. Protected markets and limits are set for each 30-day period, and the current limits are shown on each vault page. A payout depends on the capital available at settlement and can be smaller than the validated loss.
      - id: how-much-can-the-lido-dao-layer-absorb
        question: "How much can the Lido DAO layer absorb?"
        answer: |-
          Up to the value of the DAO's position in the affected vault. Following a vote in March 2026, the DAO deposited $3M in wstETH into EarnETH and $2M in USDC into EarnUSD, on the same terms as any other depositor. Once a loss of 1% or more of a vault's TVL is confirmed and meets the governance conditions, up to 100% of the DAO's shares in that vault can be burned to absorb it before it reaches other depositors. The DAO's positions are reported quarterly on the [Lido Research Forum](https://research.lido.fi/).
      - id: has-lido-earn-ever-lost-users-money
        question: "Has Lido Earn ever lost users' money?"
        answer: |-
          The Lido DAO's loss protection has been used once. After the Kelp DAO rsETH incident in April 2026, EarnETH's remaining loss was below the 1% threshold, so the DAO approved a one-off exception and burned EarnETH shares worth 144.77 ETH from its own position. EarnETH depositors were ultimately made whole. The Lido protocol, stETH and wstETH were not compromised. Read the [incident review](https://research.lido.fi/t/kelp-incident-review-earneth-exposure-response-and-risk-framework-changes/11579).
  - name: Security and risks
    q&a:
      - id: how-secure-is-lido-earn
        question: "How secure is Lido Earn?"
        answer: |-
          Lido Earn's security rests on audited contracts, vetted protocols and two layers of loss protection. The vault contracts are audited by Sherlock and Nethermind, with module and utility audits by Nethermind and MixBytes, and a bug bounty runs on Sherlock. Firelight absorbs eligible and approved losses first, within limits set for each 30-day period, followed by the Lido DAO's loss protection, up to the value of its position in the affected vault. Neither layer is insurance or a guarantee against losses.

          After the Kelp DAO rsETH exploit in April 2026, the final outcome was 0% loss for depositors, and the Lido protocol, stETH and wstETH were not compromised. Read the [incident review](https://research.lido.fi/t/kelp-incident-review-earneth-exposure-response-and-risk-framework-changes/11579).
      - id: are-the-smart-contracts-audited
        question: "Are the smart contracts audited?"
        answer: |-
          Yes. The vault contracts are audited by Sherlock and Nethermind, with module and utility audits by Nethermind and MixBytes, and a live bug bounty on Sherlock offers up to 100,000 USDC for valid findings. Firelight's smart contracts are audited by OpenZeppelin and 0xMacro. Audit reports are listed at [docs.lido.fi/earn/audits](https://docs.lido.fi/earn/audits).

          The vaults only use protocols that have undergone security audits, have robust practices, and have demonstrated reliability through long-term, large-scale usage.
      - id: what-are-the-risks
        question: "What are the risks?"
        answer: |-
          Smart contract risk, third-party protocol risk, market and economic risk, impermanent loss from liquidity provision, liquidation risk from leverage, reliance on third-party infrastructure provided by Mellow, liquidity risk and potential loss of principal. No DeFi system is entirely risk-free. Read the [risk disclosures](/earn/risk-disclosures).
  - name: Earlier vaults
    q&a:
      - id: i-hold-strategy-dvv-or-ggv-tokens-what-should-i-do
        question: "I hold stRATEGY, DVV or GGV tokens. What should I do?"
        answer: |-
          The stRATEGY and DVV vaults are no longer accepting new deposits. To move into EarnETH, connect your wallet on the [Earn](https://stake.lido.fi/earn) page and click Upgrade: your strETH or DVstETH will be deposited into EarnETH. If you choose not to upgrade your tokens, you can withdraw them as wstETH. All accumulated Mellow points, as well as Obol and SSV rewards, remain yours.

          The Lido GGV vault has been sunset. GGV positions are held in WETH, and withdrawals are available in WETH only.
  - name: Availability and partnerships
    q&a:
      - id: who-can-use-lido-earn
        question: "Who can use Lido Earn?"
        answer: |-
          The vaults are not available to U.S. persons, U.S. residents, or individuals located in other restricted jurisdictions. Under Lido's Terms of Use, users also represent that they are not accessing the vaults from, and are not citizens or residents of, the United States or the United Kingdom.
      - id: can-i-offer-lido-earn-to-my-own-users
        question: "Can I offer Lido Earn to my own users?"
        answer: |-
          Yes. Partners can [embed the Lido Widget](https://docs.lido.fi/earn/embedding-the-earn-widget/) with only the Earn page showing, or integrate Earn deposits into their own interface. A [referral code](https://docs.lido.fi/earn/referral-tracking/) added to the deposit transaction is recorded onchain, so the deposits a partner brings can be attributed to them. Revenue-share terms are available for distribution partners. Reach out to the team to discuss terms.
---
