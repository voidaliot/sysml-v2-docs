package FlashlightModel {
    private import ISQ::LuminousFluxValue;
    private import SI::lm;

    item def Electricity;
    item def PressEvent;

    port def PowerPort {
        out item supply : Electricity;
    }

    part def Battery {
        port outputPort : PowerPort;
    }

    part def Switch {
        port inputPort : ~PowerPort;
        port outputPort : PowerPort;
    }

    part def Bulb {
        port inputPort : ~PowerPort;
        attribute ratedFlux : LuminousFluxValue;
    }

    part def Flashlight {
        part battery : Battery;
        part powerSwitch : Switch;
        part bulb : Bulb;

        connect battery.outputPort to powerSwitch.inputPort;
        connect powerSwitch.outputPort to bulb.inputPort;

        exhibit state mode {
            entry; then off;
            state off;
            accept PressEvent then on;
            state on;
            accept PressEvent then off;
        }
    }

    constraint def FluxMeetsMinimum {
        in rated : LuminousFluxValue;
        in threshold : LuminousFluxValue;
        rated >= threshold
    }

    requirement def MinimumBrightness {
        doc /* The bulb's rated luminous flux shall be at least the specified minimum. */
        subject lamp : Flashlight;
        attribute minimum : LuminousFluxValue;
        require constraint { FluxMeetsMinimum(lamp.bulb.ratedFlux, minimum) }
    }

    requirement <'FL-01'> brightness : MinimumBrightness {
        attribute :>> minimum = 50 [lm];
    }

    part myFlashlight : Flashlight {
        part :>> bulb {
            attribute :>> ratedFlux = 80 [lm];
        }
    }

    satisfy brightness by myFlashlight;

    verification def BrightnessTest {
        doc /* Compare a bulb rating from its data sheet with the design requirement. */
        subject lamp : Flashlight;
        objective {
            verify brightness;
        }
        return verdict : VerificationCases::VerdictKind =
            VerificationCases::PassIf(FluxMeetsMinimum(lamp.bulb.ratedFlux, brightness.minimum));
    }

    verification testMyFlashlight : BrightnessTest {
        subject lamp = myFlashlight;
    }
}
