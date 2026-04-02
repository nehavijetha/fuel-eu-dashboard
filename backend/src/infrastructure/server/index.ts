import { routes } from "../../shared/mockData";
import express from "express";
import { calculateCB } from "../../core/compliance";
import cors from "cors";

let banked: any[] = [];

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FuelEU Backend Running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
app.get("/routes", (req, res) => {
  res.json(routes);
});
app.post("/routes/:id/baseline", (req, res) => {
  const routeId = req.params.id;

  // remove previous baseline
  routes.forEach((route) => {
    route.is_baseline = false;
  });

  // set new baseline
  const selected = routes.find((r) => r.routeId === routeId);

  if (!selected) {
    return res.status(404).json({ message: "Route not found" });
  }

  selected.is_baseline = true;

  res.json({
    message: "Baseline updated",
    route: selected,
  });
});
app.get("/routes/comparison", (req, res) => {
  const baseline = routes.find((r) => r.is_baseline);

  if (!baseline) {
    return res.status(400).json({ message: "No baseline set" });
  }

  const result = routes.map((route) => {
    const percentDiff = (route.ghgIntensity / baseline.ghgIntensity - 1) * 100;

    const compliant = route.ghgIntensity <= 89.3368;

    return {
      routeId: route.routeId,
      ghgIntensity: route.ghgIntensity,
      percentDiff: Number(percentDiff.toFixed(2)),
      compliant,
    };
  });

  res.json(result);
});
app.get("/compliance/cb", (req, res) => {
  const target = 89.3368;

  const result = routes.map((route) => {
    const energy = route.fuelConsumption * 41000;

    const cb = (target - route.ghgIntensity) * energy;

    return {
      routeId: route.routeId,
      energy,
      cb: Math.round(cb),
      status: cb > 0 ? "SURPLUS" : "DEFICIT",
    };
  });

  res.json(result);
});
app.post("/banking/bank", (req, res) => {
  const target = 89.3368;

  const result = routes.map((route) => {
    const energy = route.fuelConsumption * 41000;
    const cb = (target - route.ghgIntensity) * energy;

    if (cb > 0) {
      banked.push({
        routeId: route.routeId,
        amount: cb,
      });
    }

    return {
      routeId: route.routeId,
      cb,
      banked: cb > 0,
    };
  });

  res.json({
    message: "Banking complete",
    banked,
    result,
  });
});
app.post("/banking/apply", (req, res) => {
  const { routeId, amount } = req.body;

  const route = routes.find((r) => r.routeId === routeId);

  if (!route) {
    return res.status(404).json({ message: "Route not found" });
  }

  const target = 89.3368;
  const energy = route.fuelConsumption * 41000;
  let cb = (target - route.ghgIntensity) * energy;

  if (cb >= 0) {
    return res.status(400).json({ message: "Route is not in deficit" });
  }

  const totalBanked = banked.reduce((sum, b) => sum + b.amount, 0);

  if (amount > totalBanked) {
    return res.status(400).json({ message: "Not enough banked CB" });
  }

  // apply banking
  cb += amount;

  // deduct from bank
  let remaining = amount;
  for (let b of banked) {
    if (remaining <= 0) break;

    const deduct = Math.min(b.amount, remaining);
    b.amount -= deduct;
    remaining -= deduct;
  }

  res.json({
    message: "Bank applied",
    newCB: Math.round(cb),
    remainingBank: banked,
  });
});
app.post("/pools", (req, res) => {
  const target = 89.3368;

  // compute CB for all routes
  let ships = routes.map((route) => {
    const energy = route.fuelConsumption * 41000;
    const cb = (target - route.ghgIntensity) * energy;

    return {
      routeId: route.routeId,
      cb_before: cb,
      cb_after: cb,
    };
  });

  let surplus = ships
    .filter((s) => s.cb_before > 0)
    .sort((a, b) => b.cb_before - a.cb_before);

  let deficit = ships
    .filter((s) => s.cb_before < 0)
    .sort((a, b) => a.cb_before - b.cb_before);

  // total check
  const totalCB = ships.reduce((sum, s) => sum + s.cb_before, 0);

  if (totalCB < 0) {
    return res
      .status(400)
      .json({ message: "Pooling not possible (total CB < 0)" });
  }

  // greedy allocation
  for (let d of deficit) {
    for (let s of surplus) {
      if (d.cb_after >= 0) break;

      const transfer = Math.min(s.cb_after, Math.abs(d.cb_after));

      s.cb_after -= transfer;
      d.cb_after += transfer;
    }
  }

  res.json({
    message: "Pooling successful",
    poolSum: totalCB,
    ships,
  });
});
