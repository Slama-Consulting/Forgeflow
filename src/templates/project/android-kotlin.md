## Build

```bash
./gradlew compileDebugKotlin     # Compile
./gradlew testDebugUnitTest      # Unit tests
./gradlew lint                   # Lint
./gradlew installDebug           # Install on device
```

## Code Conventions
- **UI**: 100% Jetpack Compose, one ViewModel per feature.
- **Code**: All comments, KDoc, and documentation in English.
- **Conversation**: Respond in the same language as the user.
