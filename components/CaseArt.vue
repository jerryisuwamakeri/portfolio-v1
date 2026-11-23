<template>
  <div class="art" :class="{ compact }" aria-hidden="true">
    <!-- EMR: module sidebar and an API call -->
    <div v-if="kind === 'emr'" class="win">
      <div class="win-bar"><i /><i /><i /><span>emr.local / encounters</span></div>
      <div class="emr">
        <nav>
          <span v-for="m in modules" :key="m" :class="{ on: m === 'Encounters' }">{{ m }}</span>
        </nav>
        <div v-if="!compact" class="emr-main">
          <pre class="code"><span class="m">POST</span> /api/v1/encounters
<span class="k">Idempotency-Key:</span> <span class="s">7f3c…a91e</span></pre>
          <pre class="code"><span class="c">// 201 Created</span>
{
  <span class="k">"success"</span>: true,
  <span class="k">"message"</span>: <span class="s">"Encounter created"</span>,
  <span class="k">"data"</span>: { … }
}</pre>
        </div>
      </div>
    </div>

    <!-- Flipside: booking pipeline and suppliers -->
    <div v-else-if="kind === 'flipside'" class="win">
      <div class="win-bar"><i /><i /><i /><span>flipside / booking pipeline</span></div>
      <div class="flow">
        <div class="steps">
          <span v-for="s in steps" :key="s" :class="{ on: s === 'Re-quote' }">{{ s }}</span>
        </div>
        <div class="sup">
          <div v-for="[name, src] in suppliers" :key="name">{{ name }}<span>{{ src }}</span></div>
        </div>
      </div>
    </div>

    <!-- TraumaCompendium: the Learn screen on a phone -->
    <div v-else class="phone">
      <div class="screen">
        <div class="notch" />
        <div class="ph">
          <h4>Learn</h4>
          <div class="lesson"><small>Level 1 · Beginner</small><b>What is trauma?</b><div class="prog"><i /></div></div>
          <div class="lesson">
            <small>Language</small>
            <div class="langs"><span v-for="l in langs" :key="l" :class="{ on: l === 'EN' }">{{ l }}</span></div>
          </div>
        </div>
        <div class="tabs"><span class="on">Learn</span><span>Journal</span><span>Mood</span><span>Profile</span></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    kind: { type: String, required: true },
    compact: { type: Boolean, default: false }
  },
  data () {
    return {
      modules: ['Patients', 'Encounters', 'Laboratory', 'Pharmacy', 'Billing', 'Admissions', 'Inventory', 'Reports'],
      steps: ['Search', 'Select', 'Re-quote', 'Book', 'Confirm'],
      suppliers: [['Flights', 'Duffel Air'], ['Hotels', 'Duffel Stays'], ['Car hire', 'Booking.com Demand API']],
      langs: ['EN', 'AR', 'FR', 'HA', 'IG', 'PCM', 'SW', 'YO']
    }
  }
}
</script>

<style scoped>
.art { width: 100%; display: grid; place-items: center; font-size: 0.86rem; }
.win { width: 100%; max-width: 540px; background: var(--card); border-radius: 20px; box-shadow: 0 30px 60px -30px rgba(31, 32, 40, 0.35); overflow: hidden; }
.win-bar { display: flex; align-items: center; gap: 7px; padding: 13px 16px; border-bottom: 1px solid var(--line); }
.win-bar i { width: 11px; height: 11px; border-radius: 50%; background: var(--red); }
.win-bar i:nth-child(2) { background: var(--yellow); }
.win-bar i:nth-child(3) { background: var(--green); }
.win-bar span { margin-left: 10px; font: 400 0.74rem/1 var(--mono); color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.emr { display: grid; grid-template-columns: 140px minmax(0, 1fr); }
.emr nav { border-right: 1px solid var(--line); padding: 12px; display: grid; gap: 3px; align-content: start; }
.emr nav span { padding: 7px 10px; border-radius: 10px; color: var(--fg-2); }
.emr nav span.on { background: var(--blue-soft); color: var(--blue); font-weight: 600; }
.emr-main { padding: 16px; display: grid; gap: 12px; min-width: 0; }
.compact .emr { grid-template-columns: 1fr; }
.compact .emr nav { grid-template-columns: repeat(2, minmax(0, 1fr)); border-right: 0; gap: 6px; }

.code { margin: 0; font: 400 0.76rem/1.7 var(--mono); background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; white-space: pre; overflow-x: auto; color: var(--fg-2); }
.code .m { color: var(--green-ink); font-weight: 500; }
.code .k { color: var(--blue); }
.code .s { color: #b7791f; }
.code .c { color: var(--muted); }

.flow { padding: 18px; display: grid; gap: 14px; }
.steps { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
.steps span { padding: 9px 2px; text-align: center; border-radius: 999px; background: var(--panel); font-weight: 600; font-size: 0.7rem; color: var(--fg-2); }
.steps span.on { background: var(--blue); color: #fff; }
.compact .steps span { font-size: 0.6rem; white-space: nowrap; }
.compact .sup div:last-child { display: none; }
.sup { display: grid; gap: 8px; }
.sup div { display: flex; justify-content: space-between; gap: 12px; padding: 11px 14px; border-radius: 12px; border: 1px solid var(--line); font-weight: 600; }
.sup div span { font: 400 0.72rem/1.4 var(--mono); color: var(--muted); text-align: right; }

.phone { width: 260px; border-radius: 40px; padding: 10px; background: #1f2028; box-shadow: 0 30px 60px -24px rgba(31, 32, 40, 0.45); }
.compact .phone { width: 200px; border-radius: 32px; padding: 8px; }
.screen { border-radius: 31px; background: #fff; color: #1f2028; overflow: hidden; }
.compact .screen { border-radius: 25px; }
.notch { width: 86px; height: 22px; border-radius: 0 0 14px 14px; background: #1f2028; margin: 0 auto; }
.ph { padding: 14px 16px; display: grid; gap: 12px; }
.ph h4 { font-size: 1.25rem; font-weight: 700; }
.lesson { border-radius: 18px; background: #f4f4f6; padding: 14px; display: grid; gap: 8px; }
.lesson small { font-size: 0.66rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--blue); }
.lesson b { font-size: 0.98rem; }
.prog { height: 6px; border-radius: 6px; background: #e4e4e9; }
.prog i { display: block; width: 40%; height: 100%; border-radius: 6px; background: var(--blue); }
.langs { display: flex; flex-wrap: wrap; gap: 5px; }
.langs span { font-size: 0.66rem; font-weight: 700; padding: 5px 8px; border-radius: 999px; background: #fff; border: 1px solid #e4e4e9; }
.langs span.on { background: #1f2028; border-color: #1f2028; color: #fff; }
.compact .lesson:last-child { display: none; }
.tabs { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #e4e4e9; }
.tabs span { text-align: center; padding: 12px 0; font-size: 0.68rem; font-weight: 600; color: #8a8d98; }
.tabs span.on { color: var(--blue); }

@media (max-width: 480px) {
  .emr { grid-template-columns: 1fr; }
  .emr nav { grid-template-columns: repeat(2, minmax(0, 1fr)); border-right: 0; border-bottom: 1px solid var(--line); }
}
</style>
