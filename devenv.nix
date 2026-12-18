{pkgs, ...}: {
  packages = [
    pkgs.git
    pkgs.vtsls
    pkgs.vscode-langservers-extracted
    pkgs.yaml-language-server
    pkgs.nil
  ];

  languages = {
    typescript.enable = true;
    javascript = {
      enable = true;
      pnpm = {
        enable = true;
        install.enable = true;
      };
    };
  };

  git-hooks.hooks = {
    check-added-large-files.enable = true;
    check-merge-conflicts.enable = true;
    detect-private-keys.enable = true;
    end-of-file-fixer = {
      enable = true;
      excludes = ["devenv.lock"];
    };
    trim-trailing-whitespace.enable = true;
    check-json = {
      enable = true;
      excludes = ["tsconfig.json"]; # Contains comments
    };
    check-yaml.enable = true;
    alejandra.enable = true;
    eslint.enable = true;
  };
}
