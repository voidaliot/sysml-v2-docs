# 06 — Behavioral modeling

A station can sample a value, record the result and switch between active and standby modes. Use actions to say which work happens and states to say which behavior applies while a mode is active.

## Actions, parameters and sequencing

```sysml
package StationActions {
    item def Reading;
    action def Sample { out item measured : Reading; }
    action def RecordSample { in item received : Reading; }

    action def RecordCycle {
        action sample : Sample;
        action record : RecordSample;
        first sample then record;
        flow from sample.measured to record.received;
    }
    part def Recorder { perform action cycle : RecordCycle; }
}
```

The succession requires the sampling performance to precede recording. The flow carries a reading across their parameters. The ordering alone leaves the value unspecified. A `succession flow` can combine transfer with succession. A binding such as `bind a.x = b.x;` would instead constrain two features to have the same values. [Action succession examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/14.%20Action%20Definitions)

More complex behaviors can use a decision and guards for alternatives, a merge to bring alternative paths together, a fork to start concurrent paths, or a join to synchronize them. An action can contain nested actions. Their order on the page alone does not impose an execution order. [Control examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/17.%20Control)

## States and triggers

```sysml
package StationModes {
    item def WakeRequest;
    item def SleepRequest;

    state def RecorderMode {
        first start then standby;
        state standby;
        transition wake first standby accept WakeRequest then recording;
        state recording {
            entry action beginLog;
            exit action closeLog;
        }
        transition sleep first recording accept SleepRequest then standby;
    }
    part def Recorder { exhibit state mode : RecorderMode; }
}
```

Trace the first event. The initial succession leads to `standby`. Receiving a `WakeRequest` while in standby enables the transition to `recording` and its entry action. Receiving `SleepRequest` in recording invokes the exit action as the recorder returns to standby.

A transition can name its source explicitly, or use shorthand after the source state. `if` introduces a guard, `do` an effect and `then` the target. A state can also have a `do` action that runs while the state is active. An accept action can wait for a payload, a time trigger such as `after 5 [SI::s]`, or a change trigger beginning with `when`. For independent aspects of state, such as health and operating mode, consult the `parallel` state examples. [State decomposition](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/24.%20States) · [Transition triggers and effects](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/25.%20Transitions)

## Branches and control flow

```sysml
package ReadingReview {
    private import ScalarValues::Boolean;
    action def RouteReading {
        in accepted : Boolean;
        first start;
        then decide;
            if accepted then archive;
            if not accepted then inspectReading;
        action archive;
        then finishReview;
        action inspectReading;
        then finishReview;
        merge finishReview;
        then done;
    }
}
```

Trace both values of the input. The guards are complementary, so exactly one alternative is enabled for either Boolean value. A merge allows either branch to continue to `done`. A join would express a synchronization requirement and could leave a branch waiting for a performance that never started.

## Calculations

```sysml
package SamplingMath {
    private import ScalarValues::Real;
    calc def Midpoint {
        in low : Real;
        in high : Real;
        return midpoint : Real = (low + high) / 2;
    }
    attribute referenceValue : Real = Midpoint(10.0, 14.0);
}
```

The calculation declares input parameters and a result. For the given values the expected result is 12. A calculation can also supply an expression as the last member of its body. An action with `out` parameters is useful when the main concern is work, sequencing or interaction. [Calculation examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/30.%20Calculations)

**Try it.** Sketch an event trace containing `WakeRequest`, then `SleepRequest`, then another `SleepRequest`. Which state receives the third event? The model specifies a sleep transition only from recording, so that last request does not enable a modeled mode change.
